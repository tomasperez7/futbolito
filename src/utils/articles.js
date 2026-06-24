const articleFiles = import.meta.glob('../content/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)

  if (!match) {
    return { data: {}, content: markdown }
  }

  const data = {}
  const lines = match[1].split('\n')

  for (const line of lines) {
    const separatorIndex = line.indexOf(':')
    if (separatorIndex === -1) continue

    const key = line.slice(0, separatorIndex).trim()
    const rawValue = line.slice(separatorIndex + 1).trim()
    data[key] = rawValue.replace(/^["']|["']$/g, '')
  }

  return { data, content: match[2].trim() }
}

export const articles = Object.entries(articleFiles)
  .map(([path, markdown]) => {
    const { data, content } = parseFrontmatter(markdown)

    return {
      title: data.title,
      slug: data.slug || path.split('/').pop().replace('.md', ''),
      date: data.date,
      category: data.category || 'Opinión',
      excerpt: data.excerpt || '',
      coverImage: data.coverImage || '/images/hero-analisis-futbol.png',
      pdfPath: data.pdfPath || '',
      pdfPagePath: data.pdfPagePath || '',
      pdfPageCount: Number(data.pdfPageCount || 0),
      pdfPagePad: Number(data.pdfPagePad || 0),
      featured: data.featured === 'true',
      content,
    }
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export const categories = ['Todos', ...new Set(articles.map((article) => article.category))]

export function getArticleBySlug(slug) {
  return articles.find((article) => article.slug === slug)
}

export function getRelatedArticles(article, limit = 3) {
  return articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      if (a.category === article.category && b.category !== article.category) return -1
      if (a.category !== article.category && b.category === article.category) return 1
      return new Date(b.date) - new Date(a.date)
    })
    .slice(0, limit)
}

export function formatDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  const localDate = year && month && day ? new Date(year, month - 1, day) : new Date(date)

  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(localDate)
}
