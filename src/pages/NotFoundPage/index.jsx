import { Link } from 'react-router-dom'
import cactus from '../../assets/cactus.svg'
import s from './style.module.css'

export default function NotFoundPage() {
  return <section className={'container ' + s.missing}>
    <div aria-label="404" role="img">4<img src={cactus} alt="" />4</div>
    <h1>Page Not Found</h1>
    <p>We’re sorry, the page you requested could not be found. Please go back to the homepage.</p>
    <Link className="button" to="/">Go Home</Link>
  </section>
}
