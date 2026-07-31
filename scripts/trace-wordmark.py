"""Vetoriza o wordmark oficial com curvas suaves (navy + ponto do i)."""
import cv2
import numpy as np
from PIL import Image
from pathlib import Path

root = Path(__file__).resolve().parent.parent
public = root / "public"
img = Image.open(public / "inclusiweb-wordmark.png").convert("RGBA")
arr = np.array(img)
rgb = arr[:, :, :3].astype(np.int16)
a = arr[:, :, 3]
# opaque and not cream
mask = (a > 180) & ~((rgb[:, :, 0] > 245) & (rgb[:, :, 1] > 240) & (rgb[:, :, 2] > 230))
navy_c = np.array([30, 58, 95], dtype=np.int16)
terra_c = np.array([196, 73, 29], dtype=np.int16)
dn = np.linalg.norm(rgb.astype(np.int16) - navy_c, axis=2)
dt = np.linalg.norm(rgb.astype(np.int16) - terra_c, axis=2)
is_navy = (mask & (dn < dt)).astype(np.uint8) * 255
is_terra = (mask & (dt <= dn)).astype(np.uint8) * 255

SCALE = 4
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))


def smooth_mask(m):
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k)
    m = cv2.resize(m, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
    m = cv2.GaussianBlur(m, (0, 0), sigmaX=1.6)
    _, m = cv2.threshold(m, 128, 255, cv2.THRESH_BINARY)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
    return m


is_navy = smooth_mask(is_navy)
is_terra = smooth_mask(is_terra)

w0, h0 = img.size
# viewBox height 48 for lockup
out_h = 48.0
out_w = out_h * (w0 / h0)
sx = out_w / (w0 * SCALE)
sy = out_h / (h0 * SCALE)


def resample_closed(pts, n=40):
    pts = pts.astype(np.float64)
    diffs = np.diff(pts, axis=0, append=pts[:1])
    seg = np.hypot(diffs[:, 0], diffs[:, 1])
    total = seg.sum()
    if total < 1e-6:
        return pts
    cum = np.concatenate([[0], np.cumsum(seg)[:-1]])
    samples = np.linspace(0, total, n, endpoint=False)
    out = []
    j = 0
    for s in samples:
        while j < len(seg) - 1 and cum[j] + seg[j] < s:
            j += 1
        t = 0 if seg[j] < 1e-9 else (s - cum[j]) / seg[j]
        out.append(pts[j] * (1 - t) + pts[(j + 1) % len(pts)] * t)
    return np.array(out)


def cubic_closed_path(pts):
    n = len(pts)
    if n < 3:
        return ""
    d = [f"M{pts[0, 0]:.2f} {pts[0, 1]:.2f}"]
    for i in range(n):
        p0 = pts[(i - 1) % n]
        p1 = pts[i]
        p2 = pts[(i + 1) % n]
        p3 = pts[(i + 2) % n]
        c1 = p1 + (p2 - p0) / 6.0
        c2 = p2 - (p3 - p1) / 6.0
        d.append(
            f"C{c1[0]:.2f} {c1[1]:.2f} {c2[0]:.2f} {c2[1]:.2f} {p2[0]:.2f} {p2[1]:.2f}"
        )
    d.append("Z")
    return "".join(d)


def contours_to_path(mask_img, target_points=48, min_area=120):
    cnts, _ = cv2.findContours(mask_img, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    parts = []
    used = 0
    for c in sorted(cnts, key=cv2.contourArea, reverse=True):
        if cv2.contourArea(c) < min_area:
            continue
        peri = cv2.arcLength(c, True)
        approx = cv2.approxPolyDP(c, 0.0015 * peri, True).reshape(-1, 2).astype(np.float64)
        if len(approx) < 6:
            approx = c.reshape(-1, 2).astype(np.float64)[:: max(1, len(c) // 60)]
        # density by area: small glyphs fewer points? keep stable
        npts = max(16, min(target_points, int(peri / 18)))
        resampled = resample_closed(approx, npts)
        resampled[:, 0] *= sx
        resampled[:, 1] *= sy
        parts.append(cubic_closed_path(resampled))
        used += 1
    return " ".join(parts), used


navy_d, ncount = contours_to_path(is_navy, target_points=56, min_area=200)
terra_d, tcount = contours_to_path(is_terra, target_points=24, min_area=40)
print("wordmark paths", ncount, tcount, "size", f"{out_w:.1f}x{out_h:.1f}")

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {out_w:.2f} {out_h:.2f}" fill="none" role="img" aria-label="InclusiWeb">
  <path class="brand-wordmark__text" fill="#1E3A5F" d="{navy_d}"/>
  <path class="brand-wordmark__idot" fill="#C4491D" d="{terra_d}"/>
</svg>
"""
(public / "inclusiweb-wordmark.svg").write_text(svg, encoding="utf-8")

comp = root / "src" / "components" / "brand" / "wordmarkPaths.js"
navy_js = navy_d.replace("\\", "\\\\").replace('"', '\\"')
terra_js = terra_d.replace("\\", "\\\\").replace('"', '\\"')
comp.write_text(
    f"""/** Wordmark vetorizado da logo oficial (inclui ponto do i). */
export const WORDMARK_TEXT_PATH = "{navy_js}"
export const WORDMARK_IDOT_PATH = "{terra_js}"
export const WORDMARK_VIEWBOX = "0 0 {out_w:.2f} {out_h:.2f}"
export const WORDMARK_WIDTH = {out_w:.2f}
export const WORDMARK_HEIGHT = {out_h:.2f}
""",
    encoding="utf-8",
)
print("ok", (public / "inclusiweb-wordmark.svg").stat().st_size)
