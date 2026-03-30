import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Background elements */}
      <div className={styles.bgGrid} />
      <div className={styles.bgGlow} />
      <div className={styles.bgGlow2} />

      <div className={styles.inner}>
        {/* Copy */}
        <div className={styles.copy}>
          <div className={`${styles.badge} animate-fade-up`}>
            <span className={styles.badgeDot} />
            Software de reputación online · IA incluida
          </div>

          <h1 className={`${styles.title} animate-fade-up-delay-1`}>
            Mejora tu<br />
            <span className={styles.highlight}>reputación</span><br />
            online
          </h1>

          <p className={`${styles.subtitle} animate-fade-up-delay-2`}>
            Gestiona, responde y analiza todas tus reseñas desde un solo lugar.
            Aumenta tu calificación, genera más opiniones y monitorea a tu competencia con IA.
          </p>

          <div className={`${styles.actions} animate-fade-up-delay-3`}>
            <a href="https://calendly.com/datatrackers/demo" className="btn btn-primary btn-lg">
              Agenda una Demo
              <span className="btn-icon">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
            <a href="https://app.datatrackers.co/signup" className="btn btn-ghost btn-lg">
              Prueba gratis 14 días
            </a>
          </div>

          <div className={`${styles.trust} animate-fade-up-delay-3`}>
            {['Sin tarjeta de crédito', 'Setup en 24 horas', '+30 plataformas'].map((item) => (
              <div key={item} className={styles.trustItem}>
                <span className={styles.trustCheck}>
                  <svg viewBox="0 0 10 10" fill="none">
                    <path d="M2 5.5l2.5 2.5L8 3" stroke="var(--color-brand-navy)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard mockup */}
        <div className={`${styles.dashboard} animate-fade-up-delay-2`}>
          <div className={styles.dashboardMain}>
            {/* Header */}
            <div className={styles.dashHeader}>
              <span className={styles.dashTitle}>Reputación general</span>
              <span className={styles.dashPeriod}>Últimos 12 meses</span>
            </div>

            {/* Stats grid */}
            <div className={styles.statsGrid}>
              {[
                { label: 'Puntuación media', value: '4.48', delta: '↑ +2% vs. año anterior', type: 'up', color: 'var(--color-dt-cyan)' },
                { label: 'Reseñas totales', value: '16.677', delta: '↑ +20% período anterior', type: 'up', color: 'var(--color-text-primary)' },
                { label: 'Tasa de respuesta', value: '99.5%', delta: '↑ +2% vs. año anterior', type: 'up', color: 'var(--color-success)' },
                { label: 'Tiempo de respuesta', value: '<1 día', delta: '↓ -38% (mejora)', type: 'special', color: 'var(--color-text-primary)' },
              ].map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <div className={styles.statLabel}>{stat.label}</div>
                  <div className={styles.statValue} style={{ color: stat.color }}>{stat.value}</div>
                  <div className={`${styles.statDelta} ${stat.type === 'up' ? styles.deltaUp : stat.type === 'special' ? styles.deltaSpecial : styles.deltaDown}`}>
                    {stat.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* Mini bar chart */}
            <div className={styles.barChart}>
              {[55,65,50,70,60,75,85,80,90,95,88,100].map((h, i) => (
                <div
                  key={i}
                  className={`${styles.bar} ${i >= 6 && i % 3 === 0 ? styles.barAccent : styles.barBlue}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            {/* Rating distribution */}
            <div className={styles.ratings}>
              {[
                { stars: '★★★★★', pct: 72, color: 'var(--color-dt-cyan)' },
                { stars: '★★★★☆', pct: 18, color: 'var(--color-dt-cyan)' },
                { stars: '★★★☆☆', pct: 6,  color: 'var(--color-warning)' },
                { stars: '★☆☆☆☆', pct: 4,  color: 'var(--color-error)', starColor: 'var(--color-error)' },
              ].map((r) => (
                <div key={r.stars} className={styles.ratingRow}>
                  <span className={styles.ratingStars} style={r.starColor ? { color: r.starColor } : {}}>{r.stars}</span>
                  <div className={styles.ratingTrack}>
                    <div
                      className={styles.ratingFill}
                      style={{ '--bar-width': `${r.pct}%`, background: r.color } as React.CSSProperties}
                    />
                  </div>
                  <span className={styles.ratingCount}>{r.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badges */}
          <div className={`${styles.badgeFloat} ${styles.badgeFloatTL} float`}>
            <div className={styles.badgeFloatIcon}>⭐</div>
            <div>
              <div className={styles.badgeFloatLabel}>Google Rating</div>
              <div className={styles.badgeFloatValue}>4.8 / 5</div>
            </div>
          </div>
          <div className={`${styles.badgeFloat} ${styles.badgeFloatBR} float-alt`}>
            <div className={styles.badgeFloatIcon}>🤖</div>
            <div>
              <div className={styles.badgeFloatLabel}>IA Activa</div>
              <div className={styles.badgeFloatValue}>99% respuestas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
