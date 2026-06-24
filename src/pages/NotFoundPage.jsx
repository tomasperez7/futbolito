import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function NotFoundPage() {
  return (
    <>
      <PageHero eyebrow="404" title="Página no encontrada">
        La ruta que buscas no existe o cambió de lugar.
      </PageHero>
      <section className="section">
        <div className="container">
          <Link className="button primary" to="/articulos">
            Volver a artículos
          </Link>
        </div>
      </section>
    </>
  )
}
