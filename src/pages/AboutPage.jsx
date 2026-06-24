import { useEffect } from 'react'
import PageHero from '../components/PageHero.jsx'
import { siteConfig } from '../data/site.js'
import { setSeo } from '../utils/seo.js'

export default function AboutPage() {
  useEffect(() => {
    setSeo({
      title: 'Sobre mí',
      description: siteConfig.author,
    })
  }, [])

  return (
    <>
      <PageHero className="about-hero" eyebrow="Autor" title="Sobre mí, Tomás Perez" />

      <section className="section">
        <div className="container about-grid">
          <div className="avatar-slot">
            <img src="/images/author/sobre-mi.png" alt={siteConfig.author} />
          </div>

          <div>
            <h2>El fútbol y yo</h2>
            <div className="about-copy">
              <p>
                Soy Tomás. Quienes me conocen saben bien las cosas que me apasionan, y una de ellas siempre ha sido el fútbol. Soy hincha de
                Liga de Quito, pero desde chico el jugador que me hizo enamorarme de este deporte fue Cristiano Ronaldo. Por eso, en el fondo,
                también soy madridista, y el Real Madrid es el equipo del que más opino porque es el que más veo.
              </p>
              <p>
                Por acá dejo algunas ideas que me vienen a la mente cuando pienso en esta pasión. Son artículos concisos, directos y sin
                muchasvueltas. Cortita y al pie.
              </p>
            </div>
            <figure className="favorite-player">
              <img src="/images/author/cristiano.png" alt="Cristiano Ronaldo" />
            </figure>
          </div>
        </div>
      </section>
    </>
  )
}
