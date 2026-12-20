const base = (import.meta.env?.VITE_API_URL || 'http://localhost:3333').replace(/\/+$/, '')

export const imageUrl = path => base + path

async function request(path, init = {}) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(base + path, { ...init, signal: controller.signal })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const data = await response.json()
    if (data.status === 'ERR') throw new Error(data.message)
    return data
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchCatalog() {
  const [categories, products] = await Promise.all([
    request('/categories/all'),
    request('/products/all'),
  ])
  if (!Array.isArray(categories) || !Array.isArray(products)) throw new Error('Invalid catalog')
  return { categories, products }
}

export async function sendForm(fields, order) {
  // The course backend parses form-encoded data before it mounts the routes.
  const body = new URLSearchParams(fields)
  if (order) body.set('products', JSON.stringify(order))
  const result = await request(order ? '/order/send' : '/sale/send', { method: 'POST', body })
  if (result.status !== 'OK') throw new Error('Request failed')
}
