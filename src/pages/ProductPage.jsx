import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/productsApi.js'
import { useCart } from '../context/CartContext.jsx'
import {
  formatPrice,
  getCategoryLabel,
  getFinalPrice,
} from '../utils/productUtils.js'

export default function ProductPage() {
  const { productId } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    getProductById(productId)
      .then((data) => alive && setProduct(data))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [productId])

  if (loading) return <p role="status">Загрузка...</p>
  if (error) return <p className="error-text">Ошибка: {error}</p>

  if (!product) {
    return (
      <section className="section">
        <h1 className="section__title">Товар не найден</h1>
        <p>
          Возможно, он был удалён или указан неверный идентификатор{' '}
          <code>{productId}</code>.
        </p>
        <Link to="/catalog" className="button button--primary">
          ← Вернуться в каталог
        </Link>
      </section>
    )
  }

  const hasDiscount = product.discountPercent > 0
  const finalPrice = getFinalPrice(product)

  return (
    <article className="product-detail">
      <div className="product-detail__card product-card">
        <img
          className="product-card__image product-detail__image"
          src={product.image}
          alt={product.title}
        />
        <h1 className="product-card__title">{product.title}</h1>
        <p className="product-card__description">{product.description}</p>

        <ul className="product-detail__meta">
          <li>
            <strong>Категория:</strong> {getCategoryLabel(product.category)}
          </li>
          <li>
            <strong>Рейтинг:</strong> {product.rating} / 5
          </li>
          <li>
            <strong>Наличие:</strong>{' '}
            {product.isAvailable ? 'в наличии' : 'нет в наличии'}
          </li>
        </ul>

        <p className="product-card__price">
          {hasDiscount && (
            <span className="price-old">{formatPrice(product.price)}</span>
          )}{' '}
          {formatPrice(finalPrice)}
        </p>

        <div className="product-detail__actions">
          <Link
            to={`/order?productId=${product.id}`}
            className="button button--primary"
          >
            Оформить заявку
          </Link>
          <button
            type="button"
            className="button button--secondary"
            disabled={!product.isAvailable}
            onClick={() => addToCart(product)}
          >
            {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
          </button>
          <Link to="/catalog" className="button button--secondary">
            ← В каталог
          </Link>
        </div>
      </div>
    </article>
  )
}
