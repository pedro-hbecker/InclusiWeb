import { useId, useState } from 'react'

const GOOD_ALT =
  'Gráfico de barras mostrando o crescimento de sites acessíveis entre 2020 e 2025: cerca de 2% em 2020, 4% em 2022 e 10% em 2025.'

function AccessibleGrowthChart({ decorative = false, labelledBy }) {
  const titleId = useId()

  return (
    <svg
      className="alttext-chart"
      viewBox="0 0 320 200"
      role={decorative ? 'presentation' : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-labelledby={decorative ? undefined : labelledBy || titleId}
      xmlns="http://www.w3.org/2000/svg"
    >
      {!decorative ? <title id={titleId}>{GOOD_ALT}</title> : null}
      <rect width="320" height="200" rx="12" fill="#EEF2F6" />
      <text x="16" y="28" fill="#1E3A5F" fontSize="13" fontWeight="700" fontFamily="Public Sans, sans-serif">
        Sites acessíveis (%)
      </text>
      {/* axes */}
      <line x1="48" y1="48" x2="48" y2="160" stroke="#1E3A5F" strokeWidth="2" />
      <line x1="48" y1="160" x2="300" y2="160" stroke="#1E3A5F" strokeWidth="2" />
      {/* bars: 2020=2%→h8, 2022=4%→h16, 2025=10%→h40 scaled *4 for visibility */}
      <rect x="72" y="152" width="44" height="8" rx="4" fill="#C4491D" />
      <rect x="148" y="144" width="44" height="16" rx="4" fill="#C4491D" />
      <rect x="224" y="120" width="44" height="40" rx="4" fill="#1E3A5F" />
      <text x="94" y="178" textAnchor="middle" fill="#3D4650" fontSize="11" fontFamily="Public Sans, sans-serif">
        2020
      </text>
      <text x="170" y="178" textAnchor="middle" fill="#3D4650" fontSize="11" fontFamily="Public Sans, sans-serif">
        2022
      </text>
      <text x="246" y="178" textAnchor="middle" fill="#3D4650" fontSize="11" fontFamily="Public Sans, sans-serif">
        2025
      </text>
      <text x="94" y="146" textAnchor="middle" fill="#1E3A5F" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        2%
      </text>
      <text x="170" y="138" textAnchor="middle" fill="#1E3A5F" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        4%
      </text>
      <text x="246" y="114" textAnchor="middle" fill="#1E3A5F" fontSize="11" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
        10%
      </text>
    </svg>
  )
}

export default function AltTextDemo() {
  const [noAltText, setNoAltText] = useState('')
  const [withAltText, setWithAltText] = useState('')
  const outputNoId = useId()
  const outputYesId = useId()

  return (
    <section aria-labelledby="alt-text-demo-title" className="demo-card alttext-demo">
      <h3 id="alt-text-demo-title">Demonstração: texto alternativo</h3>
      <p className="demo-card__hint">
        O mesmo gráfico informativo — à esquerda sem <code>alt</code> útil; à direita com descrição
        correta. O texto anunciado precisa descrever o que a imagem comunica.
      </p>

      <div className="alttext-grid">
        <div className="alttext-example alttext-example--bad">
          <div className="alttext-example__head">
            <p>
              <strong>Sem alt text</strong>
            </p>
            <span className="status-chip status-chip--bad">Ruim</span>
          </div>
          <AccessibleGrowthChart decorative />
          <button
            type="button"
            onClick={() => setNoAltText('[imagem]')}
            aria-controls={outputNoId}
          >
            Simular leitor de tela
          </button>
          <p id={outputNoId} className="screen-reader-output" aria-live="polite">
            {noAltText || 'Ainda não simulado.'}
          </p>
        </div>

        <div className="alttext-example alttext-example--good">
          <div className="alttext-example__head">
            <p>
              <strong>Com alt text</strong>
            </p>
            <span className="status-chip status-chip--good">Bom</span>
          </div>
          <AccessibleGrowthChart />
          <button
            type="button"
            onClick={() => setWithAltText(GOOD_ALT)}
            aria-controls={outputYesId}
          >
            Simular leitor de tela
          </button>
          <p id={outputYesId} className="screen-reader-output" aria-live="polite">
            {withAltText || 'Ainda não simulado.'}
          </p>
        </div>
      </div>
    </section>
  )
}
