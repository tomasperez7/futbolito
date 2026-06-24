import { Send } from 'lucide-react'

export default function Newsletter() {
  return (
    <section className="feature-band">
      <div className="container newsletter">
        <div>
          <p className="section-kicker">Newsletter</p>
          <h2>Recibe nuevos artículos</h2>
          <p className="section-intro">
            Inscríbete para recibir un mail futbolero de vez en cuando.
          </p>
        </div>
        <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="newsletter-email">
            Correo electrónico
          </label>
          <input id="newsletter-email" type="email" placeholder="tu@email.com" />
          <button className="button primary" type="submit">
            <Send size={18} /> Suscribirme
          </button>
        </form>
      </div>
    </section>
  )
}
