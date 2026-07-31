import { Link } from 'react-router-dom'
import BrandLockup from '../brand/BrandLockup.jsx'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__shell">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <BrandLockup className="brand-lockup--footer" />
            <p className="site-footer__desc">
              TCC de acessibilidade digital — Pedro Henrique Becker. Cuidado, apoio e inclusão na
              prática, com VLibras e controles de leitura.
            </p>
          </div>

          <nav aria-label="Links do rodapé" className="site-footer__nav">
            <p className="site-footer__nav-title">Mapa</p>
            <ul>
              <li>
                <Link to="/">Início</Link>
              </li>
              <li>
                <Link to="/barreiras">Barreiras</Link>
              </li>
              <li>
                <Link to="/tecnologias-assistivas">Tecnologias</Link>
              </li>
              <li>
                <Link to="/formulario">Formulário</Link>
              </li>
              <li>
                <Link to="/sobre">Sobre</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            © {year} InclusiWeb · WCAG 2.2 · Inclusão digital
          </p>
        </div>
      </div>
    </footer>
  )
}
