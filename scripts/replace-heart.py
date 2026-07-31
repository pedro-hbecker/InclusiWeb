import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
text = (root / "src/components/brand/brandPaths.js").read_text(encoding="utf-8")
m = re.search(r'HANDS_PATH = "(.*?)"\n', text, re.S)
hands = m.group(1)

# Coração geométrico limpo, centrado no espaço entre as mãos (viewBox 96)
heart = (
    "M48 64.8"
    "C48 64.8 35.2 54.6 31.6 48.8"
    "C28.4 43.6 29.2 37.6 33.6 35.2"
    "C37.2 33.2 42.2 34.6 45.2 38.2"
    "C46.1 39.2 46.8 40.3 48 41.8"
    "C49.2 40.3 49.9 39.2 50.8 38.2"
    "C53.8 34.6 58.8 33.2 62.4 35.2"
    "C66.8 37.6 67.6 43.6 64.4 48.8"
    "C60.8 54.6 48 64.8 48 64.8Z"
)

(root / "src/components/brand/brandPaths.js").write_text(
    f"""/** Paths vetorizados (curvas cúbicas suaves) da logo oficial InclusiWeb. */
export const HANDS_PATH = "{hands}"
export const HEART_PATH = "{heart}"
export const ICON_VIEWBOX = "0 0 96 96"
""",
    encoding="utf-8",
)

(root / "public/inclusiweb-icon.svg").write_text(
    f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" fill="none" role="img" aria-label="InclusiWeb">
  <path class="brand-mark__hands" fill="#1E3A5F" d="{hands}"/>
  <path class="brand-mark__heart" fill="#C4491D" d="{heart}"/>
</svg>
""",
    encoding="utf-8",
)

(root / "public/favicon.svg").write_text(
    f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="InclusiWeb">
  <rect width="128" height="128" rx="28" fill="#FDFBF7"/>
  <g transform="translate(16 16)">
    <path fill="#1E3A5F" d="{hands}"/>
    <path fill="#C4491D" d="{heart}"/>
  </g>
</svg>
""",
    encoding="utf-8",
)
print("ok")
