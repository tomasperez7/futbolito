import { useEffect } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import { siteConfig } from '../data/site.js'
import { setSeo } from '../utils/seo.js'

export default function ContactPage() {
  useEffect(() => {
    setSeo({
      title: 'Contacto',
      description: 'Correo y grupo de WhatsApp de FUTBOLITO.',
    })
  }, [])

  return (
    <>
      <PageHero className="contact-hero" eyebrow="Contacto" title="Hablemos de fútbol" />

      <section className="section">
        <div className="container contact-grid contact-grid-simple">
          <div className="side-box">
            <h3>Contacto</h3>
            <div className="info-list">
              <a className="info-item" href={`mailto:${siteConfig.email}`}>
                <Mail size={22} />
                <div>
                  <strong>Email</strong>
                  <p>{siteConfig.email}</p>
                </div>
              </a>
              <a className="info-item" href={siteConfig.social.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={22} />
                <div>
                  <strong>Grupo de WhatsApp</strong>
                  <p>Únete al grupo futbolero</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
