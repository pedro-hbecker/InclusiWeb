"""Ícone: máscara HD bem suavizada + coração geométrico (sem serrilhado)."""
from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parent.parent
public = root / "public"
brand = root / "src" / "components" / "brand"

src = Image.open(public / "logo-opcoes" / "mix-3-maos.png").convert("RGBA")
arr = np.array(src)
rgb = arr[:, :, :3].astype(np.int16)

bg = (rgb[:, :, 0] > 230) & (rgb[:, :, 1] > 225) & (rgb[:, :, 2] > 210)
content = ~bg
navy = (rgb[:, :, 2] > rgb[:, :, 0] + 20) & (rgb[:, :, 0] < 90) & content

xhist = content.sum(axis=0)
gaps, gap_start, in_content = [], None, False
for x, v in enumerate(xhist):
    if v > 20:
        if gap_start is not None and in_content:
            gaps.append((gap_start, x - 1, x - 1 - gap_start))
            gap_start = None
        in_content = True
    elif in_content and gap_start is None:
        gap_start = x

icon_right = next(a for a, b, w in gaps if w > 40)
iys, ixs = np.where(content[:, :icon_right])
pad = 6
y0, y1 = max(0, int(iys.min()) - pad), min(arr.shape[0], int(iys.max()) + pad + 1)
x0, x1 = max(0, int(ixs.min()) - pad), min(icon_right, int(ixs.max()) + pad + 1)

navy_c = navy[y0:y1, x0:x1].astype(np.uint8) * 255
h0, w0 = navy_c.shape

SCALE = 5
m = cv2.resize(navy_c, None, fx=SCALE, fy=SCALE, interpolation=cv2.INTER_CUBIC)
# blur forte → contorno contínuo (sem escada de pixel)
m = cv2.GaussianBlur(m, (0, 0), sigmaX=3.2)
_, m = cv2.threshold(m, 110, 255, cv2.THRESH_BINARY)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
# segundo blur leve nas bordas
m = cv2.GaussianBlur(m, (0, 0), sigmaX=1.2)
_, m = cv2.threshold(m, 128, 255, cv2.THRESH_BINARY)

sx = 96.0 / (w0 * SCALE)
sy = 96.0 / (h0 * SCALE)


def resample_closed(pts: np.ndarray, n: int) -> np.ndarray:
    pts = pts.astype(np.float64)
    diffs = np.diff(pts, axis=0, append=pts[:1])
    seg = np.hypot(diffs[:, 0], diffs[:, 1])
    total = float(seg.sum())
    cum = np.concatenate([[0], np.cumsum(seg)[:-1]])
    samples = np.linspace(0, total, n, endpoint=False)
    out, j = [], 0
    for s in samples:
        while j < len(seg) - 1 and cum[j] + seg[j] < s:
            j += 1
        t = 0 if seg[j] < 1e-9 else (s - cum[j]) / seg[j]
        out.append(pts[j] * (1 - t) + pts[(j + 1) % len(pts)] * t)
    return np.array(out)


def cubic_closed_path(pts: np.ndarray) -> str:
    n = len(pts)
    d = [f"M{pts[0, 0]:.2f} {pts[0, 1]:.2f}"]
    for i in range(n):
        p0, p1, p2, p3 = pts[(i - 1) % n], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = p1 + (p2 - p0) / 6.0
        c2 = p2 - (p3 - p1) / 6.0
        d.append(f"C{c1[0]:.2f} {c1[1]:.2f} {c2[0]:.2f} {c2[1]:.2f} {p2[0]:.2f} {p2[1]:.2f}")
    return "".join(d) + "Z"


cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
cnts = sorted(cnts, key=cv2.contourArea, reverse=True)[:2]
hands = []
for c in cnts:
    pts = c.reshape(-1, 2).astype(np.float64)
    pts[:, 0] *= sx
    pts[:, 1] *= sy
    pts = resample_closed(pts, 28)
    hands.append(cubic_closed_path(pts))

hands_path = " ".join(hands)
HEART = (
    "M48 64C48 64 36.5 54.5 32.8 48.5C29.5 43.5 30.2 37.5 34.5 35"
    "C38 33 42.8 34.5 45.5 38C46.5 39.2 47.2 40.5 48 42.2"
    "C48.8 40.5 49.5 39.2 50.5 38C53.2 34.5 58 33 61.5 35"
    "C65.8 37.5 66.5 43.5 63.2 48.5C59.5 54.5 48 64 48 64Z"
)

(brand / "brandPaths.js").write_text(
    f'''/** Paths suaves da marca oficial InclusiWeb (mãos da arte HD + coração geométrico). */
export const HANDS_PATH = "{hands_path}"
export const HEART_PATH = "{HEART}"
export const ICON_VIEWBOX = "0 0 96 96"
''',
    encoding="utf-8",
)

svg_body = f'''  <path class="brand-mark__hands" fill="#1E3A5F" d="{hands_path}"/>
  <path class="brand-mark__heart" fill="#C4491D" d="{HEART}"/>'''

(public / "inclusiweb-icon.svg").write_text(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" role="img" aria-label="InclusiWeb">\n{svg_body}\n</svg>\n',
    encoding="utf-8",
)
(public / "favicon.svg").write_text(
    f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="InclusiWeb">
  <rect width="128" height="128" rx="28" fill="#FDFBF7"/>
  <g transform="translate(16 16)">
{svg_body}
  </g>
</svg>
''',
    encoding="utf-8",
)
print("ok", len(hands))
