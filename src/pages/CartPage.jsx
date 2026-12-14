import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/productUtils.js'

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart()

  if (!items.length) {
    return (
      <section className="section">
        <h1 className="section__title">Корзина</h1>
        <p className="empty-state">Корзина пуста.</p>
        <Link to="/catalog" className="button button--primary">
          Перейти в каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="section">
      <h1 className="section__title">Корзина</h1>

      <ul className="cart-list">
        {items.map(({ product, quantity }) => (
          <li key={product.id} className="cart-item">
            <img
              className="cart-item__image"
              src={product.image}
              alt={product.title}
            />
            <div className="cart-item__info">
              <Link to={`/catalog/${product.id}`} className="cart-item__title">
                {product.title}
              </Link>
              <span className="cart-item__price">
                {formatPrice(product.price)} × {quantity} ={' '}
                {formatPrice(product.price * quantity)}
              </span>
            </div>
            <div className="cart-item__controls">
              <button
                type="button"
                className="button button--secondary"
                onClick={() => updateQuantity(product.id, quantity - 1)}
                aria-label="Уменьшить количество"
              >
                −
              </button>
              <span className="cart-item__qty">{quantity}</span>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => updateQuantity(product.id, quantity + 1)}
                aria-label="Увеличить количество"
              >
                +
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => removeFromCart(product.id)}
                aria-label="Удалить товар"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <span>
          Итого: <strong>{formatPrice(totalPrice)}</strong>
        </span>
        <div className="cart-summary__actions">
          <button
            type="button"
            className="button button--secondary"
            onClick={clearCart}
          >
            Очистить
          </button>
          <Link to="/order" className="button button--primary">
            Оформить заявку
          </Link>
        </div>
      </div>
    </section>
  )
}
