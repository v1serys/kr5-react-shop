const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

export async function getProducts() {
  const response = await fetch(PRODUCTS_URL)
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары (${response.status})`)
  }
  return response.json()
}

export async function getProductById(productId) {
  const products = await getProducts()
  return products.find((p) => p.id === Number(productId)) ?? null
}
