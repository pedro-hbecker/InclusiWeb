export default function KeyboardNavDemo() {
  return (
    <section aria-labelledby="keyboard-nav-demo-title" className="demo-card keyboard-nav-demo">
      <h2 id="keyboard-nav-demo-title">Navegação</h2>
      <p>Use a tecla Tab para navegar entre os itens do menu. O foco visível mostra claramente onde você está.</p>
      <nav aria-label="Menu de demonstração">
        <ul className="keyboard-menu">
          <li><a href="#home">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#contato">Contato</a></li>
          <li><a href="#ajuda">Ajuda</a></li>
        </ul>
      </nav>
    </section>
  )
}
