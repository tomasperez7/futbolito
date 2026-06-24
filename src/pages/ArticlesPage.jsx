import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import ArticleCard from '../components/ArticleCard.jsx'
import PageHero from '../components/PageHero.jsx'
import { articles, categories } from '../utils/articles.js'
import { setSeo } from '../utils/seo.js'

export default function ArticlesPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todos')

  useEffect(() => {
    setSeo({
      title: 'Artículos',
      description: 'Artículos de análisis y opinión de fútbol.',
    })
  }, [])

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return articles.filter((article) => {
      const matchesCategory = category === 'Todos' || article.category === category
      const matchesQuery =
        !normalizedQuery ||
        [article.title, article.excerpt, article.category, article.content]
          .join(' ')
          .toLowerCase()
          .includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <>
      <PageHero className="articles-hero" eyebrow="Artículos" title="Todos los artículos" />

      <section className="section">
        <div className="container">
          <div className="filters">
            <label>
              <span className="eyebrow">
                <Search size={15} /> Buscar
              </span>
              <input
                className="search-input"
                type="search"
                placeholder="Buscar por jugador, sistema, entrenador..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <div className="category-list" aria-label="Filtrar por categoría">
              {categories.map((item) => (
                <button
                  className={`chip ${category === item ? 'active' : ''}`}
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="article-grid">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No hay artículos que coincidan con la búsqueda actual.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
