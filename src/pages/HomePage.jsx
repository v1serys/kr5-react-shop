import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import ProductCard from '../components/ProductCard.jsx'

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    getProducts()
      .then((data) => alive && setProducts(data))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  return (
    <>
      <section className="hero">
        <h1 className="hero__title">
          TechPulse — электроника нового поколения
        </h1>
        <p className="hero__text">
          Премиальные аудиоустройства, периферия для работы и умные гаджеты.
          Официальная гарантия, быстрая доставка, проверенное качество.
        </p>
        <Link to="/catalog" className="button button--primary">
          Перейти в каталог
        </Link>
      </section>

      <section className="section">
        <h2 className="section__title">Преимущества магазина</h2>
        <ul className="advantages-list">
          <li>Официальная гарантия 12 месяцев на все устройства;</li>
          <li>Быстрая курьерская доставка в день заказа;</li>
          <li>Только оригинальная продукция ведущих брендов;</li>
          <li>Круглосуточная поддержка и помощь в выборе.</li>
        </ul>
      </section>

      <section className="section">
        <h2 className="section__title">Популярные товары</h2>
        {loading && <p>Загрузка товаров...</p>}
        {error && <p className="error-text">Ошибка: {error}</p>}
        {!loading && !error && (
          <div className="products-grid">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        <p style={{ marginTop: 'var(--space-md)' }}>
          <Link to="/catalog" className="button button--secondary">
            Показать все товары
          </Link>
        </p>
      </section>
    </>
  )
}
