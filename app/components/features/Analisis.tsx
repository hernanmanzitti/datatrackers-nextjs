import styles from './Analisis.module.css'

const keywords = [
  { label: 'atención al cliente', type: 'positive' },
  { label: 'limpieza', type: 'positive' },
  { label: 'precio justo', type: 'positive' },
  { label: 'ubicación', type: 'positive' },
  { label: 'estacionamiento', type: 'neutral' },
  { label: 'horarios', type: 'neutral' },
  { label: 'espera', type: 'negative' },
  { label: 'ruido', type: 'negative' },
  { label: 'comida', type: 'positive' },
  { label: 'personal amable', type: 'positive' },
  { label: 'reservas', type: 'neutral' },
]

const sentiments = [
  { label: 'Positivo', pct: 72, cls: 'pos' },
  { label: 'Neutro',   pct: 20, cls: 'neu' },
  { label: 'Negativo', pct: 8,  cls: 'neg' },
]

export default function Analisis() {
  return (
    <section id="analisis" className={styles.section}>
      <div className="container">
        <div className="feature-block">
          {/* Copy */}
          <div className="feature-copy">
            <span className="section-label">Obtén resultados clave</span>
            <h2 className="heading-h2">
              Analiza <span className="highlight">palabras clave</span> para entender a tus clientes
            </h2>
            <p>
              Te ayudamos a desglosar la información a nivel de palabra clave, obteniendo datos
              valiosos directamente de tus clientes para mejorar la experiencia de compra.
            </p>
            <ul className="checklist">
              <li>Comprende mejor las necesidades reales de tus clientes</li>
              <li>Identifica patrones positivos y negativos en las reseñas</li>
              <li>Optimiza tu negocio con datos cualitativos y cuantitativos</li>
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

          {/* Keywords + Sentiment mockup */}
          <div className="mockup-frame">
            <div className={styles.miniLabel}>Análisis de keywords · Últimos 90 días</div>

            <div className={styles.cloud}>
              {keywords.map((kw) => (
                <span key={kw.label} className={`${styles.tag} ${styles[kw.type]}`}>
                  {kw.type === 'positive' ? '✓' : kw.type === 'negative' ? '✗' : '~'} {kw.label}
                </span>
              ))}
            </div>

            <div className={styles.sentimentSection}>
              <div className={styles.miniLabel}>Análisis de sentimiento</div>
              {sentiments.map((s) => (
                <div key={s.label} className={styles.sentimentRow}>
                  <span className={styles.sentimentLabel}>{s.label}</span>
                  <div className={styles.sentimentTrack}>
                    <div
                      className={`${styles.sentimentFill} ${styles[`fill_${s.cls}`]}`}
                      style={{ '--bar-width': `${s.pct}%` } as React.CSSProperties}
                    />
                  </div>
                  <span className={styles.sentimentPct}>{s.pct}%</span>
                </div>
              ))}
            </div>

            <div className={styles.insight}>
              <div className={styles.insightTitle}>💡 Insight automático</div>
              <div className={styles.insightText}>
                La palabra &ldquo;espera&rdquo; aparece en el 34% de reseñas negativas. Sugerimos revisar el proceso de turnos.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
