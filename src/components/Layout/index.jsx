import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { loadCatalog } from '../../store/catalog'
import Header from '../Header'
import Footer from '../Footer'
import s from './style.module.css'

export default function Layout() {
  const dispatch = useDispatch()
  const status = useSelector(state => state.catalog.status)
  const { pathname } = useLocation()

  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useEffect(() => {
    const title = document.querySelector('h1')?.textContent
    document.title = title ? title + ' | Garden Shop' : 'Garden Shop'
  }, [status, pathname])

  return <>
    <Header />
    <main className={s.content}>
      {status === 'ready' ? <Outlet /> : (
        <div className={s.status} role="status">
          {status === 'error' ? <>
            <h1>Could not load the catalog</h1>
            <p>Check that the shop server is running and try again.</p>
            <button className="button" onClick={() => dispatch(loadCatalog())}>Try again</button>
          </> : 'Loading the garden shop…'}
        </div>
      )}
    </main>
    <Footer />
  </>
}
