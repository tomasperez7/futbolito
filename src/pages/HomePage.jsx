import { useEffect } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { siteConfig } from '../data/site.js'
import { articles } from '../utils/articles.js'
import { setSeo } from '../utils/seo.js'

export default function HomePage() {
  const recentArticles = articles.slice(0, 6)

  useEffect(() => {
    setSeo({
      title: 'FUTBOLITO',
      description: siteConfig.description,
      image: '/images/hero-analisis-futbol.png',
    })
  }, [])

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">Mi diario futbolero</p>
            <h1>{siteConfig.name}</h1>
            <div className="hero-actions">
              <Link className="button primary" to="/articulos">
                <BookOpen size={18} /> Ver artículos
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Artículos</h2>
            </div>
            <Link className="read-more" to="/articulos">
              Artículos <ArrowRight size={18} />
            </Link>
          </div>
          <div className="article-grid">
            {recentArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
