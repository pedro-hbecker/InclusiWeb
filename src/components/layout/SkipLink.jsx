export default function SkipLink() {
  return (
    <nav className="skip-links" aria-label="Atalhos de navegação">
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>
      <a className="skip-link skip-link--second" href="#navegacao-principal">
        Pular para a navegação
      </a>
    </nav>
  )
}
