import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <NavLink to="/" className="brand-link">
          InclusiWeb
        </NavLink>
      </div>
      <nav aria-label="Navegação principal" className="site-nav">
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Início
            </NavLink>
          </li>
          <li>
            <NavLink to="/barreiras" className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Barreiras de acessibilidade
            </NavLink>
          </li>
          <li>
            <NavLink to="/tecnologias-assistivas" className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Tecnologias assistivas
            </NavLink>
          </li>
          <li>
            <NavLink to="/formulario" className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Formulário acessível
            </NavLink>
          </li>
          <li>
            <NavLink to="/sobre" className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Sobre o projeto
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
