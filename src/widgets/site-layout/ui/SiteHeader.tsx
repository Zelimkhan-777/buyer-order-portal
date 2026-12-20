import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/orders/853933" aria-label="Снабжение — мои заявки" onClick={() => setMenuOpen(false)}>
          снаб<span>жение.</span>
        </Link>
        <nav id="main-navigation" aria-label="Основная навигация" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
          <NavLink to="/orders" className={({ isActive }) => (isActive ? 'nav-active' : '')} onClick={() => setMenuOpen(false)}>
            Мои заявки
          </NavLink>
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-active' : '')} onClick={() => setMenuOpen(false)}>
            Каталог
          </NavLink>
        </nav>
        <div className="account">
          <span className="account-name">ООО Учебный покупатель</span>
          <span className="avatar" aria-hidden="true">
            УП
          </span>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} strokeWidth={2} /> : <Menu size={23} strokeWidth={2} />}
        </button>
      </div>
    </header>
  )
}
