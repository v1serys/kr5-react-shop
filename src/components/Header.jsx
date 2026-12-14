import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const NAV = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
  { to: '/cart', label: 'Корзина' },
]

export default function Header() {
  const { totalItems } = useCart()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo">
          TechPulse
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {NAV.map((item) => (
              <li key={item.to} className="site-nav__item">
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    'site-nav__link' +
                    (isActive ? ' site-nav__link--active' : '')
                  }
                >
                  {item.label}
                  {item.to === '/cart' && totalItems > 0 && (
                    <span className="cart-badge">{totalItems}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
