import { useEffect, useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Download } from 'lucide-react'
import { marked } from 'marked'
import ArticleCard from '../components/ArticleCard.jsx'
import ShareButtons from '../components/ShareButtons.jsx'
import { formatDate, getArticleBySlug, getRelatedArticles } from '../utils/articles.js'
import { setSeo } from '../utils/seo.js'

marked.use({
  gfm: true,
  breaks: false,
})

export default function ArticlePage() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  const html = useMemo(() => {
    if (!article) return ''
    return marked.parse(article.content)
  }, [article])

  const pdfPages = useMemo(() => {
    if (!article?.pdfPagePath || !article.pdfPageCount) return []

    return Array.from({ length: article.pdfPageCount }, (_, index) => ({
      number: index + 1,
      src: `${article.pdfPagePath}-${String(index + 1).padStart(article.pdfPagePad || 1, '0')}.png`,
    }))
  }, [article])

  useEffect(() => {
    if (!article) return

    setSeo({
      title: article.title,
      description: article.excerpt,
      image: article.coverImage,
      url: window.location.href,
    })
  }, [article])

  if (!article) {
    return <Navigate to="/articulos" replace />
  }

  const relatedArticles = getRelatedArticles(article)

  return (
    <>
      <header className="article-header">
        <div className="container">
          <div className="meta-row">
            <span className="pill">{article.category}</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
          </div>
          <h1>{article.title}</h1>
          {article.excerpt && <p>{article.excerpt}</p>}
        </div>
      </header>

      {!pdfPages.length && (
        <div className="article-cover">
          <img src={article.coverImage} alt="" />
        </div>
      )}

      <section className="section">
        <div className="container article-layout">
          {pdfPages.length ? (
            <article className="pdf-document" aria-label={article.title}>
              {article.pdfPath && (
                <a className="button primary pdf-download" href={article.pdfPath} download>
                  <Download size={18} />
                  Descargar PDF original
                </a>
              )}
              <div className="pdf-pages">
                {pdfPages.map((page) => (
                  <figure className="pdf-page" key={page.src}>
                    <img
                      src={page.src}
                      alt={`${article.title} - página ${page.number}`}
                      loading={page.number === 1 ? 'eager' : 'lazy'}
                    />
                  </figure>
                ))}
              </div>
            </article>
          ) : (
            <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          )}
          <ShareButtons article={article} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">También puede interesarte</p>
              <h2>Artículos relacionados</h2>
            </div>
          </div>
          <div className="article-grid">
            {relatedArticles.map((relatedArticle) => (
              <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
