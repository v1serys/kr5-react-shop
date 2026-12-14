import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProducts } from '../api/productsApi.js'
import { filterAndSortProducts } from '../utils/productUtils.js'
import CatalogControls from '../components/CatalogControls.jsx'
import ProductList from '../components/ProductList.jsx'

export default function CatalogPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'default'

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

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all' || value === 'default') next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  const visible = useMemo(
    () => filterAndSortProducts(products, { query, category, sort }),
    [products, query, category, sort],
  )

  return (
    <section className="section">
      <h1 className="section__title">Каталог гаджетов и аксессуаров</h1>
      <p>
        Выберите подходящие устройства для работы, гейминга и отдыха.
        Воспользуйтесь поиском и фильтрами для быстрого подбора.
      </p>

      <CatalogControls
        query={query}
        category={category}
        sort={sort}
        count={visible.length}
        onQueryChange={(v) => updateParam('q', v)}
        onCategoryChange={(v) => updateParam('category', v)}
        onSortChange={(v) => updateParam('sort', v)}
      />

      {loading && <p role="status">Загрузка товаров...</p>}
      {error && <p className="error-text">Ошибка: {error}</p>}
      {!loading && !error && <ProductList products={visible} />}
    </section>
  )
}
