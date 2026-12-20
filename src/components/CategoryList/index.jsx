import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { imageUrl } from '../../utils/api'
import s from './style.module.css'

export default function CategoryList({ limit }) {
  const categories = useSelector(state => state.catalog.categories)
  return <div className={'grid ' + s.categories}>
    {categories.slice(0, limit).map(({ id, image, title }) =>
      <Link key={id} to={'/categories/' + id}>
        <img loading="lazy" src={imageUrl(image)} alt="" />
        {title}
      </Link>
    )}
  </div>
}
