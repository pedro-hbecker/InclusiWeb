import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Projeto desenvolvido como Trabalho de Conclusão de Curso Técnico em Informática, por Pedro Henrique Becker. Código disponível para fins educacionais.
        {' '}
        <Link to="/sobre">Sobre o projeto</Link>
      </p>
    </footer>
  )
}
