import { limit } from '../../store/cart'
import s from './style.module.css'

export default function Quantity({ value, onChange, max = limit }) {
  return <div className={s.counter} role="group" aria-label="Quantity">
    <button aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
    <output>{value}</output>
    <button aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
  </div>
}
