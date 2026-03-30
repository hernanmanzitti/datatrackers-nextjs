import styles from './Sucursales.module.css'

const branches = [
  { name: 'Palermo Hollywood', rating: '4.8', reviews: 342, delta: '+0.3', type: 'up', rank: '#1' },
  { name: 'Recoleta',          rating: '4.6', reviews: 287, delta: '+0.1', type: 'up', rank: '#2' },
  { name: 'San Telmo',         rating: '4.4', reviews: 198, delta: '0.0',  type: 'neutral', rank: '#3' },
  { name: 'Belgrano',          rating: '4.2', reviews: 156, delta: '-0.2', type: 'down', rank: '#4' },
  { name: 'Villa Crespo',      rating: '3.9', reviews: 94,  delta: '-0.4', type: 'down', rank: '#5' },
]

export default function Sucursales() {
  return (
    <section id="sucursales" className={styles.section}>
      <div className="container">
        <div className="feature-block feature-block--reverse">
          {/* Table mockup */}
          <div className="mockup-frame mockup-frame--light">
            <div className={styles.tableHeader}>
              <div className={styles.tableTitle}>Ranking de sucursales</div>
              <div className={styles.tablePeriod}>Ene - Mar 2025</div>
            </div>

            <div className={styles.table}>
              <div className={styles.thead}>
                <span>Sucursal</span>
                <span>Rating</span>
                <span>Reseñas</span>
                <span>Variación</span>
                <span>Rank</span>
              </div>

              {branches.map((b) => (
                <div key={b.name} className={styles.row}>
                  <span className={styles.branchName}>{b.name}</span>
                  <span className={styles.branchRating}>{b.rating} ⭐</span>
                  <span className={styles.branchVal}>{b.reviews}</span>
                  <span>
                    <span className={`${styles.delta} ${styles[`delta_${b.type}`]}`}>{b.delta}</span>
                  </span>
                  <span className={styles.branchRank}>{b.rank}</span>
                </div>
              ))}
            </div>

            <div className={styles.alert}>
              <div className={styles.alertTitle}>⚡ Acción recomendada</div>
              <div className={styles.alertText}>
                Villa Crespo bajó 0.4 puntos este trimestre. Revisar reseñas recientes.
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="feature-copy feature-copy--dark">
            <span className="section-label section-label--dark">Identifica fortalezas y áreas de mejora</span>
            <h2 className="heading-h2" style={{ color: 'var(--color-text-dark)' }}>
              Compara el <span className="highlight--dark">rendimiento</span> de tus sucursales
            </h2>
            <p>
              Visualiza de un vistazo qué sucursales están liderando y cuáles necesitan atención.
              Toma decisiones informadas para mejorar la experiencia del cliente en toda tu cadena.
            </p>
            <ul className="checklist checklist--dark">
              <li>Ranking en tiempo real de todas tus sucursales</li>
              <li>Alertas automáticas cuando una sucursal baja su rating</li>
              <li>Compara con el desempeño de la competencia en la zona</li>
              <li>Informes mensuales automáticos por correo</li>
            </ul>
            <div>
              <a href="https://calendly.com/datatrackers/demo" className="btn btn-primary btn-lg">
                Agenda una Demo
                <span className="btn-icon">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
