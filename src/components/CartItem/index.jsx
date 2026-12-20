import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { imageUrl } from '../../utils/api'
import { change, remove } from '../../store/cart'
import Quantity from '../Quantity'
import Price from '../Price'
import s from './style.module.css'

export default function CartItem({ product, quantity }) {
  const { id, image, title } = product
  const dispatch = useDispatch()
  return <article className={s.item}>
    <img src={imageUrl(image)} alt="" />
    <div className={s.content}>
      <div className={s.title}>
        <Link to={'/products/' + id} title={title}>{title}</Link>
        <button aria-label={'Remove ' + title} onClick={() => dispatch(remove(id))}>×</button>
      </div>
      <div className={s.row}>
        <Quantity value={quantity} onChange={value => dispatch(change({ id, quantity: value }))} />
        <Price product={product} quantity={quantity} />
      </div>
    </div>
  </article>
}
