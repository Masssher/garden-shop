import CategoryList from '../../components/CategoryList'
import s from './style.module.css'

export default function CategoriesPage() {
  return <section className="container page">
    <h1 className={s.title}>Categories</h1>
    <CategoryList />
  </section>
}
