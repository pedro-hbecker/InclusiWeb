import { useMemo, useState } from 'react'

function hexToRGB(hex) {
  const normalized = hex.replace('#', '')
  const bigint = parseInt(normalized, 16)
  const r = (bigint >> 16) & 255
  const g = (bigint >> 8) & 255
  const b = bigint & 255
  return [r, g, b]
}

function linearize(value) {
  const srgb = value / 255
  return srgb <= 0.03928
    ? srgb / 12.92
    : Math.pow((srgb + 0.055) / 1.055, 2.4)
}

function luminance(hex) {
  const [r, g, b] = hexToRGB(hex)
  const R = linearize(r)
  const G = linearize(g)
  const B = linearize(b)
  return 0.2126 * R + 0.7152 * G + 0.0722 * B
}

export default function ContrastChecker() {
  const [textColor, setTextColor] = useState('#1E3A5F')
  const [bgColor, setBgColor] = useState('#F6F7F5')

  const { ratio, rating } = useMemo(() => {
    const L1 = luminance(textColor)
    const L2 = luminance(bgColor)
    const lighter = Math.max(L1, L2)
    const darker = Math.min(L1, L2)
    const contrastRatio = (lighter + 0.05) / (darker + 0.05)
    let currentRating = 'Reprovado'
    if (contrastRatio >= 7) currentRating = 'AAA'
    else if (contrastRatio >= 4.5) currentRating = 'AA'
    return {
      ratio: contrastRatio,
      rating: currentRating,
    }
  }, [textColor, bgColor])

  return (
    <section aria-labelledby="contrast-checker-title" className="demo-card contrast-checker-demo">
      <h2 id="contrast-checker-title">Contraste e legibilidade</h2>
      <div className="contrast-controls">
        <label>
          Cor do texto
          <input
            type="color"
            value={textColor}
            onChange={(event) => setTextColor(event.target.value)}
          />
        </label>
        <label>
          Cor de fundo
          <input
            type="color"
            value={bgColor}
            onChange={(event) => setBgColor(event.target.value)}
          />
        </label>
      </div>
      <div className="contrast-result" style={{ background: bgColor, color: textColor }}>
        <p>Contraste: {ratio.toFixed(2)}:1</p>
        <p className={`contrast-badge contrast-${rating.toLowerCase()}`}>
          {rating}
        </p>
        <p>Este exemplo mostra a combinação selecionada.</p>
      </div>
    </section>
  )
}
