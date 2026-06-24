import { useState } from 'react'
import { Send } from 'lucide-react'

export default function Newsletter() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setStatus('loading')
    setMessage('')

    try {
      const response = await fetch('https://formsubmit.co/ajax/tomas_perez_7@hotmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error('No se pudo enviar la suscripcion.')
      }

      form.reset()
      setStatus('success')
      setMessage('Listo, quedaste inscrito.')
    } catch {
      setStatus('error')
      setMessage('No se pudo completar. Intentalo otra vez en un momento.')
    }
  }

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
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="newsletter-email">
            Correo electrónico
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            required
          />
          <input type="hidden" name="_subject" value="Nueva suscripción a FUTBOLITO" />
          <input type="hidden" name="_captcha" value="false" />
          <button className="button primary" type="submit" disabled={status === 'loading'}>
            <Send size={18} /> {status === 'loading' ? 'Enviando' : 'Suscribirme'}
          </button>
          {message && (
            <p className={`newsletter-message ${status}`} role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
