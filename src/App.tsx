import { useEffect, useRef, type ReactNode } from 'react'
import './App.css'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=White+Manor+Country+Club%2C+831+Providence+Rd%2C+Malvern%2C+PA+19355'

const placeholders = [
  {
    id: 'schedule',
    title: 'Schedule',
    copy: 'Ceremony and celebration timing will appear here once finalized.',
  },
  {
    id: 'rsvp',
    title: 'RSVP',
    copy: 'An RSVP form will live here. For now, this section is a placeholder.',
  },
  {
    id: 'travel',
    title: 'Travel & Stay',
    copy: 'Hotel recommendations and travel notes will be added soon.',
  },
  {
    id: 'dress-code',
    title: 'Dress Code',
    copy: 'Attire guidance will be shared here closer to the day.',
  },
  {
    id: 'registry',
    title: 'Registry',
    copy: 'Registry links will be posted here when ready. No online gifts yet.',
  },
] as const

function useReveal() {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return ref
}

function RevealSection({
  className,
  children,
  id,
}: {
  className: string
  children: ReactNode
  id?: string
}) {
  const ref = useReveal()
  return (
    <section id={id} ref={ref} className={`section reveal ${className}`}>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero__atmosphere" aria-hidden="true">
          <span className="hero__bloom hero__bloom--one" />
          <span className="hero__bloom hero__bloom--two" />
        </div>

        <div className="hero__content">
          <h1 className="hero__names">
            Sandeep
            <span className="hero__amp">&</span>
            Anjali
          </h1>
          <p className="hero__headline">Together with their families</p>
          <p className="hero__support">March 20, 2027 · Malvern, PA</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#venue">
              Venue details
            </a>
            <a className="btn btn--ghost" href="#rsvp">
              RSVP soon
            </a>
          </div>
        </div>
      </header>

      <RevealSection id="venue" className="venue">
        <div className="section__inner">
          <p className="section__eyebrow">The celebration</p>
          <h2 className="section__title">Where we gather</h2>
          <p className="section__lead">
            Join us for a day of warmth, laughter, and quiet joy.
          </p>
          <div className="venue__card">
            <h3 className="venue__name">White Manor Country Club</h3>
            <p className="venue__address">
              831 Providence Rd
              <br />
              Malvern, PA 19355
            </p>
            <a
              className="venue__map"
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </RevealSection>

      {placeholders.map((item) => (
        <RevealSection key={item.id} id={item.id} className="placeholder">
          <div className="section__inner">
            <p className="section__eyebrow">Coming soon</p>
            <h2 className="section__title">{item.title}</h2>
            <div className="placeholder__box">
              <span className="placeholder__label">Placeholder</span>
              <p className="placeholder__copy">{item.copy}</p>
            </div>
          </div>
        </RevealSection>
      ))}

      <footer className="footer">
        <p>
          <strong>Sandeep & Anjali</strong>
          <br />
          March 20, 2027
        </p>
      </footer>
    </div>
  )
}
