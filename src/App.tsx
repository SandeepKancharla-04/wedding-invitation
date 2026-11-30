import { useEffect, useRef, useState, type ReactNode } from 'react'
import './App.css'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=White+Manor+Country+Club%2C+831+Providence+Rd%2C+Malvern%2C+PA+19355'

type PageId =
  | 'home'
  | 'venue'
  | 'schedule'
  | 'rsvp'
  | 'travel'
  | 'dress-code'
  | 'registry'

const NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'venue', label: 'Venue' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'travel', label: 'Travel' },
  { id: 'dress-code', label: 'Dress Code' },
  { id: 'registry', label: 'Registry' },
  { id: 'rsvp', label: 'RSVP' },
]

const PLACEHOLDERS: Record<
  Exclude<PageId, 'home' | 'venue'>,
  { title: string; intro: string; note: string }
> = {
  schedule: {
    title: 'Schedule',
    intro: 'A gentle outline of the day will live here once times are set.',
    note: 'Ceremony and celebration timing — placeholder for later.',
  },
  rsvp: {
    title: 'RSVP',
    intro: 'We cannot wait to celebrate with you.',
    note: 'RSVP form coming soon — placeholder for later. No backend yet.',
  },
  travel: {
    title: 'Travel & Stay',
    intro: 'Getting here and resting nearby.',
    note: 'Hotel recommendations and travel notes — placeholder for later.',
  },
  'dress-code': {
    title: 'Dress Code',
    intro: 'A note on attire for the day.',
    note: 'Dress guidance will appear here closer to March — placeholder.',
  },
  registry: {
    title: 'Registry',
    intro: 'Your presence is the greatest gift.',
    note: 'Registry links will be added when ready — placeholder only.',
  },
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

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
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return ref
}

function Reveal({
  as: Tag = 'div',
  className = '',
  children,
}: {
  as?: 'div' | 'section' | 'article'
  className?: string
  children: ReactNode
}) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <Tag ref={ref as never} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  )
}

function SiteHeader({
  page,
  onNavigate,
}: {
  page: PageId
  onNavigate: (id: PageId) => void
}) {
  return (
    <header className="site-header">
      <p className="site-brand">Sandeep & Anjali</p>
      <nav className="site-nav" aria-label="Wedding pages">
        {NAV.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`site-nav__link${page === item.id ? ' is-active' : ''}`}
            aria-current={page === item.id ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  )
}

function HomePage({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return (
    <>
      <div className="home-hero" aria-hidden="true">
        <div className="home-hero__atmosphere">
          <span className="home-hero__bloom home-hero__bloom--one" />
          <span className="home-hero__bloom home-hero__bloom--two" />
        </div>
      </div>

      <section className="names-block" aria-label="Invitation">
        <img
          className="names-block__frame"
          src="/botanical-frame.svg"
          alt=""
        />
        <div className="names-block__content">
          <h1 className="names-block__names">
            Sandeep
            <span className="names-block__amp">&</span>
            Anjali
          </h1>
          <p className="names-block__headline">Together with their families</p>
          <p className="names-block__date">March 20, 2027</p>
          <p className="names-block__place">Malvern, Pennsylvania</p>
          <div className="names-block__ctas">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onNavigate('rsvp')}
            >
              RSVP
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => onNavigate('venue')}
            >
              Venue
            </button>
          </div>
        </div>
      </section>

      <section className="home-stories">
        <div className="home-stories__inner">
          <Reveal as="article" className="story-block">
            <h2 className="story-block__title">The celebration</h2>
            <p className="story-block__copy">
              Join us for a day of warmth, laughter, and quiet joy at White
              Manor Country Club.
            </p>
          </Reveal>
          <Reveal as="article" className="story-block">
            <h2 className="story-block__title">Coming soon</h2>
            <p className="story-block__copy">
              Schedule, travel notes, dress code, and registry details will
              appear on their pages as we finalize them.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function VenuePage() {
  return (
    <div className="page">
      <div className="page__inner">
        <Reveal>
          <h1 className="page__title">Venue</h1>
          <p className="page__intro">
            Where we gather on March 20, 2027.
          </p>
          <div className="venue-block">
            <h2 className="venue-block__name">White Manor Country Club</h2>
            <p className="venue-block__address">
              831 Providence Rd
              <br />
              Malvern, PA 19355
            </p>
            <a
              className="venue-block__map"
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

function PlaceholderPage({
  pageId,
}: {
  pageId: Exclude<PageId, 'home' | 'venue'>
}) {
  const content = PLACEHOLDERS[pageId]
  return (
    <div className="page">
      <div className="page__inner">
        <Reveal>
          <h1 className="page__title">{content.title}</h1>
          <p className="page__intro">{content.intro}</p>
          <p className="placeholder-mark">Placeholder</p>
          <p className="page__note">{content.note}</p>
        </Reveal>
      </div>
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState<PageId>('home')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [page])

  return (
    <div className="site">
      <SiteHeader page={page} onNavigate={setPage} />
      <main className="site-main">
        {page === 'home' && <HomePage onNavigate={setPage} />}
        {page === 'venue' && <VenuePage />}
        {page !== 'home' && page !== 'venue' && (
          <PlaceholderPage pageId={page} />
        )}
      </main>
      <footer className="site-footer">
        <strong>Sandeep & Anjali</strong>
        March 20, 2027
      </footer>
    </div>
  )
}
