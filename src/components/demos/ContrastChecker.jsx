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
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4)
}

function luminance(hex) {
  const [r, g, b] = hexToRGB(hex)
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
}

export default function ContrastChecker() {
  const [textColor, setTextColor] = useState('#1E3A5F')
  const [bgColor, setBgColor] = useState('#F6F7F5')

  const { ratio, rating, tip } = useMemo(() => {
    const L1 = luminance(textColor)
    const L2 = luminance(bgColor)
    const lighter = Math.max(L1, L2)
    const darker = Math.min(L1, L2)
    const contrastRatio = (lighter + 0.05) / (darker + 0.05)
    let currentRating = 'Reprovado'
    let currentTip = 'Abaixo de 4,5:1 — falha no nível AA para texto normal (WCAG 2.2).'
    if (contrastRatio >= 7) {
      currentRating = 'AAA'
      currentTip = 'Excelente (≥ 7:1) — atende AAA para texto normal.'
    } else if (contrastRatio >= 4.5) {
      currentRating = 'AA'
      currentTip = 'Aprovado em AA (≥ 4,5:1). Para AAA, busque ≥ 7:1.'
    }
    return {
      ratio: contrastRatio,
      rating: currentRating,
      tip: currentTip,
    }
  }, [textColor, bgColor])

  return (
    <section aria-labelledby="contrast-checker-title" className="demo-card contrast-checker-demo">
      <h3 id="contrast-checker-title">Demonstração: verificador de contraste</h3>
      <p className="demo-card__hint">
        Texto e fundo precisam de contraste suficiente. Ajuste as cores e veja se passam em AA ou
        AAA.
      </p>
      <div className="contrast-controls">
        <label htmlFor="contrast-text-color">
          Cor do texto
          <input
            id="contrast-text-color"
            type="color"
            value={textColor}
            onChange={(event) => setTextColor(event.target.value)}
          />
        </label>
        <label htmlFor="contrast-bg-color">
          Cor de fundo
          <input
            id="contrast-bg-color"
            type="color"
            value={bgColor}
            onChange={(event) => setBgColor(event.target.value)}
          />
        </label>
      </div>
      <div
        className="contrast-result"
        style={{ background: bgColor, color: textColor }}
      >
        <output aria-live="polite">
          <p>
            Contraste: <strong>{ratio.toFixed(2)}:1</strong>
          </p>
          <p className={`contrast-badge contrast-${rating.toLowerCase()}`}>{rating}</p>
          <p>{tip}</p>
          <p>Exemplo de texto com a combinação selecionada.</p>
        </output>
      </div>
    </section>
  )
}
