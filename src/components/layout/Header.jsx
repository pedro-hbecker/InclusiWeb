import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import BrandLockup from '../brand/BrandLockup.jsx'

const links = [
  { to: '/', label: 'Início', end: true },
  { to: '/barreiras', label: 'Barreiras' },
  { to: '/tecnologias-assistivas', label: 'Tecnologias' },
  { to: '/formulario', label: 'Formulário' },
  { to: '/sobre', label: 'Sobre' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const buttonRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const root = document.documentElement
    const main = document.getElementById('conteudo-principal')

    if (menuOpen) {
      root.dataset.navOpen = 'true'
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      main?.setAttribute('inert', '')
      main?.setAttribute('aria-hidden', 'true')
      return () => {
        delete root.dataset.navOpen
        document.body.style.overflow = prev
        main?.removeAttribute('inert')
        main?.removeAttribute('aria-hidden')
      }
    }

    delete root.dataset.navOpen
    main?.removeAttribute('inert')
    main?.removeAttribute('aria-hidden')
    return undefined
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const firstLink = navRef.current?.querySelector('a')
    firstLink?.focus()
    return undefined
  }, [menuOpen])

  return (
    <header className={`site-header ${menuOpen ? 'site-header--nav-open' : ''}`}>
      <div className="site-header__bar">
        <NavLink to="/" className="brand-link" aria-label="InclusiWeb — página inicial">
          <BrandLockup showTagline />
        </NavLink>

        <button
          ref={buttonRef}
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="navegacao-principal"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`nav-toggle__icon ${menuOpen ? 'nav-toggle__icon--open' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="nav-toggle__label">{menuOpen ? 'Fechar' : 'Menu'}</span>
        </button>

        <nav
          id="navegacao-principal"
          ref={navRef}
          aria-label="Navegação principal"
          className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}
        >
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
