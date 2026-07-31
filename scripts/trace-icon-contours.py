"""Revetoriza o ícone com máscara suavizada + cúbicas (sem serrilhado de pixel)."""
import cv2
import numpy as np
from PIL import Image
from pathlib import Path

root = Path(__file__).resolve().parent.parent
public = root / "public"
img = Image.open(public / "inclusiweb-icon.png").convert("RGBA")
arr = np.array(img)
rgb = arr[:, :, :3].astype(np.int16)
a = arr[:, :, 3]
mask = a > 180
navy_c = np.array([30, 58, 95], dtype=np.int16)
terra_c = np.array([196, 73, 29], dtype=np.int16)
dn = np.linalg.norm(rgb - navy_c, axis=2)
dt = np.linalg.norm(rgb - terra_c, axis=2)
is_navy = (mask & (dn < dt) & (dn < 90)).astype(np.uint8) * 255
is_terra = (mask & (dt <= dn) & (dt < 90)).astype(np.uint8) * 255

# Upscale + blur + rethreshold = borda contínua, sem “pixel stair”
SCALE = 4
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))


def smooth_mask(m):
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k)
    m = cv2.resize(m, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
    m = cv2.GaussianBlur(m, (0, 0), sigmaX=2.2)
    _, m = cv2.threshold(m, 128, 255, cv2.THRESH_BINARY)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))
    return m


is_navy = smooth_mask(is_navy)
is_terra = smooth_mask(is_terra)

w0, h0 = img.size
# destino final 96x96
out_w, out_h = 96.0, 96.0
sx = out_w / (w0 * SCALE)
sy = out_h / (h0 * SCALE)


def resample_closed(pts, n=48):
    """Reamostra contorno fechado com espaçamento uniforme."""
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
    """Cúbicas suaves tipo Catmull-Rom através dos pontos (fechado)."""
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


def contours_to_path(mask_img, target_points=56, min_area=800):
    cnts, hier = cv2.findContours(mask_img, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    if not cnts:
        return "", 0
    # ordenar por área
    items = sorted(cnts, key=cv2.contourArea, reverse=True)
    parts = []
    used = 0
    for c in items:
        area = cv2.contourArea(c)
        if area < min_area:
            continue
        pts = c.reshape(-1, 2).astype(np.float64)
        # simplificar levemente antes de reamostrar
        peri = cv2.arcLength(c, True)
        approx = cv2.approxPolyDP(c, 0.0018 * peri, True).reshape(-1, 2).astype(np.float64)
        if len(approx) < 8:
            approx = pts[:: max(1, len(pts) // 80)]
        resampled = resample_closed(approx, target_points)
        resampled[:, 0] *= sx
        resampled[:, 1] *= sy
        parts.append(cubic_closed_path(resampled))
        used += 1
    return " ".join(parts), used


navy_d, ncount = contours_to_path(is_navy, target_points=40, min_area=2000)
terra_d, tcount = contours_to_path(is_terra, target_points=28, min_area=400)
print("paths", ncount, tcount, "len", len(navy_d), len(terra_d))

svg = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" role="img" aria-label="InclusiWeb">
  <path class="brand-mark__hands" fill="#1E3A5F" d="{navy_d}"/>
  <path class="brand-mark__heart" fill="#C4491D" d="{terra_d}"/>
</svg>
"""
(public / "inclusiweb-icon.svg").write_text(svg, encoding="utf-8")

fav = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="InclusiWeb">
  <rect width="128" height="128" rx="28" fill="#FDFBF7"/>
  <g transform="translate(16 16)">
    <path fill="#1E3A5F" d="{navy_d}"/>
    <path fill="#C4491D" d="{terra_d}"/>
  </g>
</svg>
"""
(public / "favicon.svg").write_text(fav, encoding="utf-8")

comp = root / "src" / "components" / "brand" / "brandPaths.js"
navy_js = navy_d.replace("\\", "\\\\").replace('"', '\\"')
terra_js = terra_d.replace("\\", "\\\\").replace('"', '\\"')
comp.write_text(
    f"""/** Paths vetorizados (curvas cúbicas suaves) da logo oficial InclusiWeb. */
export const HANDS_PATH = "{navy_js}"
export const HEART_PATH = "{terra_js}"
export const ICON_VIEWBOX = "0 0 96 96"
""",
    encoding="utf-8",
)

# preview
try:
    from subprocess import check_call
    import json
except Exception:
    pass

print("wrote", (public / "inclusiweb-icon.svg").stat().st_size)
