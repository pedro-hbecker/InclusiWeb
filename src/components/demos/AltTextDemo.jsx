import { useState } from 'react'

export default function AltTextDemo() {
  const [noAltText, setNoAltText] = useState('')
  const [withAltText, setWithAltText] = useState('')

  return (
    <section aria-labelledby="alt-text-demo-title" className="demo-card alttext-demo">
      <h2 id="alt-text-demo-title">Compatibilidade com tecnologias assistivas</h2>
      <div className="alttext-grid">
        <div className="alttext-example">
          <p><strong>Sem alt text</strong></p>
          <img
            src="https://picsum.photos/seed/acessibilidade-demo/300/200"
            alt=""
            aria-hidden="true"
          />
          <button type="button" onClick={() => setNoAltText('[imagem]')}>
            Simular leitor de tela
          </button>
          {noAltText && <p className="screen-reader-output">{noAltText}</p>}
        </div>
        <div className="alttext-example">
          <p><strong>Com alt text</strong></p>
          <img
            src="https://picsum.photos/seed/acessibilidade-demo/300/200"
            alt="Gráfico de barras mostrando o crescimento de sites acessíveis entre 2020 e 2025"
          />
          <button type="button" onClick={() => setWithAltText('Gráfico de barras mostrando o crescimento de sites acessíveis entre 2020 e 2025')}>
            Simular leitor de tela
          </button>
          {withAltText && <p className="screen-reader-output">{withAltText}</p>}
        </div>
      </div>
    </section>
  )
}
