import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { clear } from '../../store/cart'
import { money, summarize } from '../../utils/products'
import CartItem from '../../components/CartItem'
import RequestForm from '../../components/RequestForm'
import s from './style.module.css'

export default function CartPage() {
  const cart = useSelector(state => state.cart)
  const products = useSelector(state => state.catalog.products)
  const dispatch = useDispatch()
  const dialog = useRef(null)
  const [pending, setPending] = useState(false)
  const { items, total, count } = summarize(cart, products)
  const order = items.map(({ product, quantity }) => ({ id: product.id, quantity }))

  function showConfirmation() {
    dispatch(clear())
    dialog.current.showModal()
  }

  return <section className={'container ' + s.cart}>
    <div className="heading">
      <h1>Shopping cart</h1>
      <Link to="/products"><span>Back to the store</span></Link>
    </div>
    {count ? <div className={s.columns}>
      <div className={s.items} inert={pending}>
        {items.map(item => <CartItem key={item.product.id} {...item} />)}
      </div>
      <aside className={s.details}>
        <h2>Order details</h2>
        <p>{count} {count === 1 ? 'item' : 'items'}</p>
        <p className={s.total}>Total <strong>{money(total)}</strong></p>
        <RequestForm order={order} onSuccess={showConfirmation} onPending={setPending} />
      </aside>
    </div> : <>
      <p>Looks like you have no items in your basket currently.</p>
      <Link className="button" to="/products">Continue Shopping</Link>
    </>}
    <dialog ref={dialog} className={s.modal} aria-labelledby="confirmed">
      <button aria-label="Close" onClick={() => dialog.current.close()}>×</button>
      <h2 id="confirmed">Congratulations!</h2>
      <p>Your order has been successfully placed on the website.</p>
      <p>A manager will contact you shortly to confirm your order.</p>
    </dialog>
  </section>
}
