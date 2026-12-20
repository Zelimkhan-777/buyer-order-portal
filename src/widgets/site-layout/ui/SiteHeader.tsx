import { Link, NavLink } from 'react-router'

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/orders/853933" aria-label="Снабжение — мои заявки">
          снаб<span>жение.</span>
        </Link>
        <nav aria-label="Основная навигация" className="main-nav">
          <NavLink to="/orders" className={({ isActive }) => (isActive ? 'nav-active' : '')}>
            Мои заявки
          </NavLink>
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-active' : '')}>
            Каталог
          </NavLink>
        </nav>
        <div className="account">
          <span className="account-name">ООО Учебный покупатель</span>
          <span className="avatar" aria-hidden="true">
            УП
          </span>
        </div>
      </div>
    </header>
  )
}
