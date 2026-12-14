import ProductCard from './ProductCard.jsx'

export default function ProductList({ products }) {
  if (!products.length) {
    return (
      <p className="empty-state" role="status">
        Товары не найдены. Попробуйте изменить параметры поиска.
      </p>
    )
  }
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
