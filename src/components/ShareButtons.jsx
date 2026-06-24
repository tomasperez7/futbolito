import { MessageCircle, Network } from 'lucide-react'

export default function ShareButtons({ article }) {
  const currentUrl =
    typeof window === 'undefined'
      ? `https://tusitio.com/articulos/${article.slug}`
      : window.location.href
  const text = encodeURIComponent(`${article.title} - ${article.excerpt}`)
  const url = encodeURIComponent(currentUrl)

  return (
    <aside className="share-box">
      <h3>Compartir artículo</h3>
      <div className="share-buttons">
        <a
          href={`https://twitter.com/intent/tweet?text=${text}&url=${url}`}
          target="_blank"
          rel="noreferrer"
        >
          X / Twitter
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
          target="_blank"
          rel="noreferrer"
        >
          <Network size={17} /> LinkedIn
        </a>
        <a href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> WhatsApp
        </a>
      </div>
    </aside>
  )
}
