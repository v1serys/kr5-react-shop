export const CATEGORY_LABELS = {
  audio: 'Аудио',
  accessories: 'Аксессуары',
  wearables: 'Носимые устройства',
}

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] || category
}

export function getFinalPrice(product) {
  if (product.discountPercent > 0) {
    return Math.round(product.price * (1 - product.discountPercent / 100))
  }
  return product.price
}

export function formatPrice(value) {
  return `${new Intl.NumberFormat('ru-RU').format(value)} руб.`
}

export function filterAndSortProducts(products, { query, category, sort }) {
  let result = [...products]

  if (query && query.trim() !== '') {
    const q = query.trim().toLowerCase()
    result = result.filter((p) => p.title.toLowerCase().includes(q))
  }

  if (category && category !== 'all') {
    result = result.filter((p) => p.category === category)
  }

  if (sort === 'asc') result.sort((a, b) => a.price - b.price)
  else if (sort === 'desc') result.sort((a, b) => b.price - a.price)
  else if (sort === 'name')
    result.sort((a, b) => a.title.localeCompare(b.title))

  return result
}
