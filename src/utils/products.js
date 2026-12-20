// The spelling of discont_price belongs to the API.
export const onSale = p => p.discont_price != null && p.discont_price >= 0 && p.discont_price < p.price
export const price = p => onSale(p) ? p.discont_price : p.price
export const cents = p => Math.round(price(p) * 100)
export const discount = p => Math.round((1 - price(p) / p.price) * 100)
export const money = value => '$' + (Number.isInteger(value) ? value : value.toFixed(2))

export function filterProducts(products, { categoryId, sale, from, to, sort }) {
  const matches = products.filter(p =>
    (!categoryId || p.categoryId === categoryId) &&
    (!sale || onSale(p)) &&
    (!from || price(p) >= Number(from)) &&
    (!to || price(p) <= Number(to))
  )
  if (sort === 'asc') matches.sort((a, b) => price(a) - price(b))
  if (sort === 'desc') matches.sort((a, b) => price(b) - price(a))
  if (sort === 'name') matches.sort((a, b) => a.title.localeCompare(b.title, 'en'))
  return matches
}

export function summarize(cart, products) {
  const items = []
  let total = 0
  let count = 0
  for (const product of products) {
    const quantity = cart[product.id]
    if (!quantity) continue
    items.push({ product, quantity })
    count += quantity
    total += cents(product) * quantity
  }
  return { items, count, total: total / 100 }
}
