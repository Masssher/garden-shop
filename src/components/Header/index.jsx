import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import logo from '../../assets/logo.svg'
import s from './style.module.css'

const links = [['/', 'Main Page'], ['/categories', 'Categories'], ['/products', 'All products'], ['/sales', 'All sales']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const count = useSelector(state => Object.values(state.cart).reduce((a, b) => a + b, 0))
  return <header className={s.header} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <div className={'container ' + s.row}>
      <Link to="/" aria-label="Garden Shop home" onClick={() => setOpen(false)}>
        <img className={s.logo} src={logo} alt="" width="70" height="70" />
      </Link>
      <nav id="navigation" aria-label="Main" className={open ? s.open : ''}>
        {links.map(([path, label]) =>
          <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>
        )}
      </nav>
      <Link className={s.bag} to="/cart" aria-label={'Shopping cart, ' + count + ' items'} onClick={() => setOpen(false)}>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M8 13H40L45 46H3Z M16 21V10a8 8 0 0 1 16 0v11"/>
        </svg>
        {count > 0 && <span>{count}</span>}
      </Link>
      <button type="button" className={s.menu} aria-label="Menu" aria-expanded={open}
        aria-controls="navigation" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d={open ? 'M5 5L27 27M27 5L5 27' : 'M2 6H30M2 16H30M2 26H30'} />
        </svg>
      </button>
    </div>
  </header>
}
