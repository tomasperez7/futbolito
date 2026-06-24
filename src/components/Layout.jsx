import { NavLink, Outlet } from 'react-router-dom'
import { CircleDot, Mail, PenLine } from 'lucide-react'
import { siteConfig } from '../data/site.js'

export default function Layout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="container nav" aria-label="Navegación principal">
          <NavLink className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              <CircleDot size={20} />
            </span>
            <span>
              {siteConfig.name}
              <small>Pizarra Táctica</small>
            </span>
          </NavLink>

          <div className="nav-links">
            <NavLink to="/" end>
              Inicio
            </NavLink>
            <NavLink to="/articulos">Artículos</NavLink>
            <NavLink to="/sobre-mi">Sobre mí</NavLink>
            <NavLink to="/contacto">Contacto</NavLink>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <PenLine size={18} />
            </span>
            <span>
              {siteConfig.name}
            </span>
          </div>
          <div className="footer-links">
            <NavLink to="/articulos">Artículos</NavLink>
            <NavLink to="/sobre-mi">Autor</NavLink>
            <NavLink to="/contacto">
              <Mail size={16} /> Contacto
            </NavLink>
          </div>
        </div>
      </footer>
    </div>
  )
}
