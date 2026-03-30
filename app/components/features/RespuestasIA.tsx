import styles from './RespuestasIA.module.css'

export default function RespuestasIA() {
  return (
    <section id="respuestas-ia" className={styles.section}>
      <div className="container">
        <div className="feature-block feature-block--reverse">
          {/* Review feed mockup */}
          <div className="mockup-frame mockup-frame--light">
            <div className={styles.feedLabel}>Bandeja de reseñas</div>

            <div className={styles.feed}>
              {/* Review 1 — positiva con respuesta IA */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewMeta}>
                    <div className={styles.avatar} style={{ background: 'linear-gradient(135deg, #1a4793, #646caa)' }}>MG</div>
                    <div>
                      <div className={styles.reviewAuthor}>María González</div>
                      <div className={styles.reviewTime}>hace 2 horas</div>
                    </div>
                  </div>
                  <div className={styles.reviewRight}>
                    <span className={styles.platform}>Google</span>
                    <span className={styles.stars}>★★★★★</span>
                  </div>
                </div>
                <p className={styles.reviewText}>
                  &ldquo;Excelente servicio, el personal muy atento y las instalaciones impecables. Volveré sin duda.&rdquo;
                </p>
                <div className={styles.response}>
                  <div className={styles.responseLabel}>
                    <span>Respuesta del negocio</span>
                    <span className={styles.aiBadge}>IA</span>
                  </div>
                  <p className={styles.responseText}>
                    ¡Muchas gracias, María! Nos alegra que hayas tenido una experiencia tan positiva. Te esperamos pronto.
                  </p>
                </div>
              </div>

              {/* Review 2 — negativa con alerta */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewMeta}>
                    <div className={styles.avatar} style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)' }}>JP</div>
                    <div>
                      <div className={styles.reviewAuthor}>Juan Pérez</div>
                      <div className={styles.reviewTime}>hace 5 horas</div>
                    </div>
                  </div>
                  <div className={styles.reviewRight}>
                    <span className={styles.platform}>TripAdvisor</span>
                    <span className={`${styles.stars} ${styles.starsWarning}`}>★★☆☆☆</span>
                  </div>
                </div>
                <p className={styles.reviewText}>
                  &ldquo;La espera fue muy larga y el personal no fue muy amable en la atención.&rdquo;
                </p>
                <div className={styles.alertBadge}>
                  <span className={styles.alertIcon}>⚠</span>
                  <span className={styles.alertText}>
                    <strong>Alerta de negatividad</strong> · Se sugiere respuesta prioritaria en menos de 2 horas
                  </span>
                </div>
              </div>

              {/* Review 3 — 4 estrellas con respuesta IA */}
              <div className={styles.reviewItem}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewMeta}>
                    <div className={styles.avatar} style={{ background: 'linear-gradient(135deg, #22c55e, #0094ff)' }}>LC</div>
                    <div>
                      <div className={styles.reviewAuthor}>Laura Castillo</div>
                      <div className={styles.reviewTime}>ayer</div>
                    </div>
                  </div>
                  <div className={styles.reviewRight}>
                    <span className={styles.platform}>Google</span>
                    <span className={styles.stars}>★★★★☆</span>
                  </div>
                </div>
                <p className={styles.reviewText}>
                  &ldquo;Muy buena experiencia. La ubicación es perfecta y el precio muy razonable.&rdquo;
                </p>
                <div className={styles.response}>
                  <div className={styles.responseLabel}>
                    <span>Respuesta del negocio</span>
                    <span className={styles.aiBadge}>IA</span>
                  </div>
                  <p className={styles.responseText}>
                    ¡Gracias Laura! Nos alegra que la ubicación y el precio hayan superado tus expectativas. ¡Esperamos verte pronto!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="feature-copy feature-copy--dark">
            <span className="section-label section-label--dark">Responde de manera eficiente</span>
            <h2 className="heading-h2" style={{ color: 'var(--color-text-dark)' }}>
              Automatiza y personaliza tus <span className="highlight--dark">respuestas</span>
            </h2>
            <p>
              Contamos con respuestas prediseñadas y opciones impulsadas por IA que se ajustan
              a la calificación y comentario de cada usuario, haciendo que tus clientes se sientan valorados.
            </p>
            <ul className="checklist checklist--dark">
              <li>Mejora la satisfacción del cliente con respuestas personalizadas</li>
              <li>Aumenta el compromiso con tu marca en todas las plataformas</li>
              <li>Ahorra tiempo con respuestas automáticas adaptadas al contexto</li>
              <li>Alertas en tiempo real para reseñas negativas prioritarias</li>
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
