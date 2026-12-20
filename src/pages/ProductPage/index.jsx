import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { add, limit } from '../../store/cart'
import { imageUrl } from '../../utils/api'
import Price from '../../components/Price'
import Quantity from '../../components/Quantity'
import NotFoundPage from '../NotFoundPage'
import s from './style.module.css'

export default function ProductPage() {
  const { productId } = useParams()
  const dispatch = useDispatch()
  const product = useSelector(state => state.catalog.products.find(p => String(p.id) === productId))
  const count = useSelector(state => state.cart[productId] || 0)
  const [quantity, setQuantity] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])
  if (!product) return <NotFoundPage />

  function handleAdd() {
    dispatch(add({ id: product.id, quantity }))
    setAdded(true)
    setQuantity(1)
  }
  const long = product.description.length > 260
  return <article className={'container page ' + s.detail}>
    <img src={imageUrl(product.image)} alt={product.title} />
    <div className={s.info}>
      <h1>{product.title}</h1>
      <Price product={product} detail />
      <div className={s.purchase}>
        <Quantity value={quantity} max={limit - count} onChange={setQuantity} />
        <button className={added ? 'button added' : 'button'} onClick={handleAdd} disabled={added || count >= limit}>
          {added ? 'Added' : count >= limit ? 'Limit reached' : 'Add to cart'}
        </button>
      </div>
      <div className={s.description}>
        <h3>Description</h3>
        <p>{long && !expanded ? product.description.slice(0, 260).trimEnd() + '…' : product.description}</p>
        {long && <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Show less' : 'Read more'}
        </button>}
      </div>
    </div>
  </article>
}
