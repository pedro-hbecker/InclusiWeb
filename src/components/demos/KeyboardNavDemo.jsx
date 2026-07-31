export default function KeyboardNavDemo() {
  const handleClick = (event) => {
    event.preventDefault()
  }

  return (
    <section aria-labelledby="keyboard-nav-demo-title" className="demo-card keyboard-nav-demo">
      <h3 id="keyboard-nav-demo-title">Demonstração: menu só com teclado</h3>
      <p className="demo-card__hint">
        Use <kbd>Tab</kbd> e <kbd>Shift+Tab</kbd> para percorrer os itens. O anel de foco mostra
        onde você está — essencial para quem não usa mouse.
      </p>
      <nav aria-label="Menu de demonstração">
        <ul className="keyboard-menu">
          <li>
            <a href="#demo-inicio" onClick={handleClick}>
              Início
            </a>
          </li>
          <li>
            <a href="#demo-sobre" onClick={handleClick}>
              Sobre
            </a>
          </li>
          <li>
            <a href="#demo-servicos" onClick={handleClick}>
              Serviços
            </a>
          </li>
          <li>
            <a href="#demo-contato" onClick={handleClick}>
              Contato
            </a>
          </li>
          <li>
            <a href="#demo-ajuda" onClick={handleClick}>
              Ajuda
            </a>
          </li>
        </ul>
      </nav>
    </section>
  )
}
