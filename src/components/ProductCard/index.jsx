import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { add, limit } from '../../store/cart'
import { imageUrl } from '../../utils/api'
import { discount, onSale } from '../../utils/products'
import Price from '../Price'
import s from './style.module.css'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const full = useSelector(state => state.cart[product.id] >= limit)
  const link = '/products/' + product.id

  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1500)
    return () => clearTimeout(timer)
  }, [added])

  function handleAdd() {
    dispatch(add({ id: product.id }))
    setAdded(true)
  }

  return <article className={s.card}>
    <div className={s.photo}>
      <Link to={link} tabIndex={-1} aria-hidden="true">
        <img loading="lazy" src={imageUrl(product.image)} alt="" />
      </Link>
      {onSale(product) && <span>-{discount(product)}%</span>}
      <button className={added ? 'button added' : 'button'} disabled={added || full} onClick={handleAdd}>
        {added ? 'Added' : full ? 'Limit reached' : 'Add to cart'}
      </button>
    </div>
    <div className={s.info}>
      <Link to={link} title={product.title}>{product.title}</Link>
      <Price product={product} />
    </div>
  </article>
}
