import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatDate } from '../utils/articles.js'

export default function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <Link to={`/articulos/${article.slug}`} aria-label={`Leer ${article.title}`}>
        <img src={article.coverImage} alt="" loading="lazy" />
      </Link>
      <div className="article-card-body">
        <div className="meta-row">
          <span className="pill">{article.category}</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </div>
        <h3>
          <Link to={`/articulos/${article.slug}`}>{article.title}</Link>
        </h3>
        {article.excerpt && <p>{article.excerpt}</p>}
        <Link className="read-more" to={`/articulos/${article.slug}`}>
          Leer más <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  )
}
