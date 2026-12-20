import { money, onSale, price, discount } from '../../utils/products'
import s from './style.module.css'

export default function Price({ product, detail = false, quantity = 1 }) {
  return <div className={s.price + (detail ? ' ' + s.detail : '')}>
    <strong>{money(Math.round(price(product) * 100) * quantity / 100)}</strong>
    {onSale(product) && <>
      <del>{money(Math.round(product.price * 100) * quantity / 100)}</del>
      {detail && <span>-{discount(product)}%</span>}
    </>}
  </div>
}
