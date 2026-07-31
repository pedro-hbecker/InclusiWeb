/**
 * Demo: texto de link pobre ("clique aqui") vs descritivo.
 */
export default function LinkTextDemo() {
  return (
    <section aria-labelledby="link-text-demo-title" className="demo-card link-text-demo">
      <h3 id="link-text-demo-title">Demonstração: texto de links</h3>
      <p className="demo-card__hint">
        Leitores de tela listam links fora de contexto. “Clique aqui” não diz para onde o link vai.
      </p>

      <div className="before-after">
        <div className="before-after__panel before-after__panel--bad">
          <div className="alttext-example__head">
            <p>
              <strong>Ruim</strong>
            </p>
            <span className="status-chip status-chip--bad">Evite</span>
          </div>
          <p>
            Para saber mais sobre barreiras, <a href="#ruim">clique aqui</a>.
          </p>
        </div>

        <div className="before-after__panel before-after__panel--good">
          <div className="alttext-example__head">
            <p>
              <strong>Bom</strong>
            </p>
            <span className="status-chip status-chip--good">Prefira</span>
          </div>
          <p>
            Leia mais sobre{' '}
            <a href="#bom">barreiras de acessibilidade na navegação</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
