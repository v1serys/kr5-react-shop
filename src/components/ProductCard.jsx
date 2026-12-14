import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import {
  formatPrice,
  getCategoryLabel,
  getFinalPrice,
} from '../utils/productUtils.js'

export default function ProductCard({ product, showCartButton = true }) {
  const { addToCart } = useCart()
  const hasDiscount = product.discountPercent > 0
  const finalPrice = getFinalPrice(product)
  const isFeatured = product.rating > 4.7
  const cardClass =
    'product-card' +
    (hasDiscount ? ' product-card--discount' : '') +
    (!hasDiscount && isFeatured ? ' product-card--featured' : '')

  return (
    <article className={cardClass}>
      {hasDiscount && (
        <span className="product-card__badge">
          Скидка -{product.discountPercent}%
        </span>
      )}
      {!hasDiscount && isFeatured && (
        <span className="product-card__badge">Хит</span>
      )}

      <img
        className="product-card__image"
        src={product.image}
        alt={product.title}
        loading="lazy"
      />

      <h3 className="product-card__title">{product.title}</h3>

      <p className="product-card__description">
        {getCategoryLabel(product.category)} · рейтинг {product.rating} ·{' '}
        {product.isAvailable ? 'в наличии' : 'нет в наличии'}
      </p>

      <p className="product-card__price">
        {hasDiscount && (
          <span className="price-old">{formatPrice(product.price)}</span>
        )}{' '}
        {formatPrice(finalPrice)}
      </p>

      <div className="product-card__actions">
        <Link
          to={`/catalog/${product.id}`}
          className="button button--secondary product-card__button"
        >
          Подробнее
        </Link>

        {showCartButton && (
          <button
            type="button"
            className="button button--primary product-card__button"
            disabled={!product.isAvailable}
            onClick={() => addToCart(product)}
          >
            {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
          </button>
        )}
      </div>
    </article>
  )
}
