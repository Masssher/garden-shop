import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import ProductCard from '../../components/ProductCard'
import RequestForm from '../../components/RequestForm'
import { onSale } from '../../utils/products'
import s from './style.module.css'

export default function HomePage() {
  const products = useSelector(state => state.catalog.products)
  const offers = products.filter(onSale).slice(0, 4)

  return <>
    <section className={s.hero}>
      <div className="container">
        <h1>Amazing Discounts <br />on Garden Products!</h1>
        <Link className="button" to="/sales">Check out</Link>
      </div>
    </section>
    <div className={'container ' + s.sections}>
      <section>
        <div className="heading">
          <h2>Categories</h2>
          <Link to="/categories"><span>All categories</span></Link>
        </div>
        <CategoryList limit={4} />
      </section>
      <section className={s.offer}>
        <h2>5% off on the first order</h2>
        <RequestForm />
      </section>
      {offers.length > 0 && <section>
        <div className="heading">
          <h2>Sale</h2>
          <Link to="/sales"><span>All sales</span></Link>
        </div>
        <div className={'grid ' + s.cards}>
          {offers.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>}
    </div>
  </>
}
