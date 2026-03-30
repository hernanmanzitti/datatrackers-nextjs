import styles from './Plataformas.module.css'

const plataformas = [
  { icon: '🔍', name: 'Google Business', bg: '#e8f0fe' },
  { icon: '🦉', name: 'TripAdvisor',     bg: '#e8f5e9' },
  { icon: '📘', name: 'Facebook',        bg: '#e3f2fd' },
  { icon: '🏨', name: 'Booking.com',     bg: '#e8f4fd' },
  { icon: '🛵', name: 'Uber Eats',       bg: '#fff3e0' },
  { icon: '🏠', name: 'Airbnb',          bg: '#fce4ec' },
  { icon: '⭐', name: 'Trustpilot',      bg: '#e8f5e9' },
  { icon: '✈️', name: 'Expedia',         bg: '#e3f2fd' },
  { icon: '📱', name: 'Google Play',     bg: '#e8f5e9' },
  { icon: '🌟', name: 'Yelp',           bg: '#fff8e1' },
  { icon: '💼', name: 'Glassdoor',       bg: '#e8f5e9' },
  { icon: '🔎', name: 'Indeed',          bg: '#e3f2fd' },
  { icon: '🚗', name: 'Cars.com',        bg: '#f3e5f5' },
  { icon: '📍', name: 'Foursquare',      bg: '#e0f7fa' },
  { icon: '🍽️', name: 'OpenTable',       bg: '#fce4ec' },
]

export default function Plataformas() {
  return (
    <section id="plataformas" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label section-label--dark">Más de 30 sitios que monitoreamos, sin límites</span>
          <h2 className="heading-h2" style={{ color: 'var(--color-text-dark)' }}>
            <span style={{ color: 'var(--color-brand-royal)' }}>DataTrackers</span> monitoreando reseñas
          </h2>
          <p>Nos conectamos con múltiples plataformas para gestionar reseñas desde un solo lugar y mejorar tu reputación.</p>
        </div>

        <div className={styles.grid}>
          {plataformas.map((p) => (
            <div key={p.name} className={styles.card}>
              <div className={styles.logo} style={{ background: p.bg }}>
                {p.icon}
              </div>
              <span className={styles.name}>{p.name}</span>
            </div>
          ))}
        </div>

        <p className={styles.more}>
          Y <strong>+15 plataformas más</strong> incluyendo Apple Maps, Zomato, PedidosYa, Rappi y otras según tu industria.
        </p>
      </div>
    </section>
  )
}
