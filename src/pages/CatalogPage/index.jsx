import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { filterProducts } from '../../utils/products'
import ProductCard from '../../components/ProductCard'
import NotFoundPage from '../NotFoundPage'
import s from './style.module.css'

export default function CatalogPage({ onlySale = false }) {
  const { categoryId } = useParams()
  const { categories, products } = useSelector(state => state.catalog)
  const [params, setParams] = useSearchParams()
  const category = categories.find(c => String(c.id) === categoryId)
  if (categoryId && !category) return <NotFoundPage />

  const title = category?.title || (onlySale ? 'Discounted items' : 'All products')
  const from = params.get('from') || ''
  const to = params.get('to') || ''
  const sale = onlySale || params.get('sale') === '1'
  const sort = params.get('sort') || ''
  const invalid = Number(from) < 0 || Number(to) < 0 || (to !== '' && Number(from) > Number(to))
  const results = filterProducts(products, { categoryId: category?.id, from, to, sale, sort })

  function setFilter(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return <section className="container page">
    <h1>{title}</h1>
    <div className={s.filters}>
      <div className={s.range} role="group" aria-label="Price">
        Price
        <input aria-label="Price from" type="number" min="0" step="0.01" placeholder="from"
          value={from} onChange={e => setFilter('from', e.target.value)} />
        <input aria-label="Price to" type="number" min="0" step="0.01" placeholder="to"
          value={to} onChange={e => setFilter('to', e.target.value)} />
      </div>
      {!onlySale && <label>Discounted items
        <input type="checkbox" checked={sale} onChange={e => setFilter('sale', e.target.checked ? '1' : '')} />
      </label>}
      <label>Sorted
        <select aria-label="Sorted" value={sort} onChange={e => setFilter('sort', e.target.value)}>
          <option value="">by default</option>
          <option value="asc">price, low to high</option>
          <option value="desc">price, high to low</option>
          <option value="name">by name</option>
        </select>
      </label>
      {params.size > 0 && <button onClick={() => setParams({}, { replace: true })}>Reset filters</button>}
    </div>
    {invalid ? <p role="alert">Enter a valid price range starting at zero or above.</p> :
      results.length ? <div className="grid">
        {results.map(product => <ProductCard product={product} key={product.id} />)}
      </div> : <p role="status">No products found. Try a different price range or <Link className={s.link} to="/products">view all products</Link>.</p>}
  </section>
}
