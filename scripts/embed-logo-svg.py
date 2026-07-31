from pathlib import Path
import base64
from PIL import Image

public = Path(__file__).resolve().parent.parent / "public"
icon_path = public / "inclusiweb-icon.png"
logo_path = public / "inclusiweb-logo.png"
icon = icon_path.read_bytes()
logo = logo_path.read_bytes()
ib64 = base64.b64encode(icon).decode()
lb64 = base64.b64encode(logo).decode()
iw, ih = Image.open(icon_path).size
lw, lh = Image.open(logo_path).size

(public / "inclusiweb-icon.svg").write_text(
    f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {iw} {ih}" role="img" aria-label="InclusiWeb">
  <image href="data:image/png;base64,{ib64}" width="{iw}" height="{ih}" preserveAspectRatio="xMidYMid meet"/>
</svg>
""",
    encoding="utf-8",
)

(public / "inclusiweb-logo.svg").write_text(
    f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {lw} {lh}" role="img" aria-label="InclusiWeb">
  <image href="data:image/png;base64,{lb64}" width="{lw}" height="{lh}" preserveAspectRatio="xMidYMid meet"/>
</svg>
""",
    encoding="utf-8",
)

(public / "favicon.svg").write_text(
    f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="InclusiWeb">
  <rect width="128" height="128" rx="28" fill="#FDFBF7"/>
  <image href="data:image/png;base64,{ib64}" x="8" y="10" width="112" height="108" preserveAspectRatio="xMidYMid meet"/>
</svg>
""",
    encoding="utf-8",
)

print("svg embeds ok", iw, ih, lw, lh)
