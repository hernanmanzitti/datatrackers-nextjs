import styles from './CTAFinal.module.css'

export default function CTAFinal() {
  return (
    <section id="cta-final" className={styles.section}>
      <div className={styles.bg} aria-hidden="true" />
      <div className="container">
        <div className={styles.inner}>
          <span className="section-label">Más reseñas, mejor reputación</span>

          <h2 className={`heading-display ${styles.heading}`}>
            ¿Listo para <span className="highlight">empezar</span>?<br />
            Comienza hoy mismo
          </h2>

          <p className={styles.sub}>
            Monitorea, analiza y responde a todas tus reseñas desde un solo lugar.
            Setup en 24 horas.
          </p>

          <div className={styles.actions}>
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

          <p className={styles.disclaimer}>
            Sin tarjeta de crédito · Cancelación en cualquier momento · Soporte incluido
          </p>
        </div>
      </div>
    </section>
  )
}
