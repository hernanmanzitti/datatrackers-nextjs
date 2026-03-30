import styles from './GeneraResenas.module.css'

const channels = ['Email', 'SMS', 'QR Code', 'NPS', 'Encuesta privada', 'WhatsApp']

export default function GeneraResenas() {
  return (
    <section id="genera-resenas" className={styles.section}>
      <div className="container">
        <div className="feature-block">
          {/* Copy */}
          <div className="feature-copy">
            <span className="section-label">Aumenta tus reseñas</span>
            <h2 className="heading-h2">
              Solicita más que solo <span className="highlight">opiniones</span>
            </h2>
            <p>
              Utilizamos email marketing, códigos QR, NPS, encuestas privadas y SMS para
              recopilar opiniones y dirigir a los usuarios a los sitios de reseñas correctos.
            </p>
            <ul className="checklist">
              <li>Aumenta el volumen de reseñas en todas las plataformas</li>
              <li>Mejora la calificación general mes a mes</li>
              <li>Recolecta opiniones en múltiples canales simultáneamente</li>
              <li>Filtra feedback privado antes de publicar en plataformas</li>
            </ul>
            <div className={styles.channels}>
              {channels.map((ch) => (
                <span key={ch} className={styles.pill}>
                  <span className={styles.pillDot} />
                  {ch}
                </span>
              ))}
            </div>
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

          {/* QR + NPS mockup */}
          <div className="mockup-frame">
            {/* QR block */}
            <div className={styles.qrBlock}>
              <div className={styles.qrCode}>
                <div className={styles.qrCodeInner} />
              </div>
              <div>
                <div className={styles.qrLabel}>Código QR activo · Sucursal Palermo</div>
                <div className={styles.qrValue}>+847 escaneos este mes</div>
                <div className={styles.qrDelta}>↑ +23% vs. mes anterior</div>
              </div>
            </div>

            {/* NPS */}
            <div className={styles.npsSection}>
              <div className={styles.sectionMiniLabel}>NPS · Últimos 30 días</div>
              <div className={styles.npsRow}>
                {[
                  { value: '68%', label: 'Promotores', cls: styles.promotors },
                  { value: '22%', label: 'Neutros', cls: styles.neutros },
                  { value: '10%', label: 'Detractores', cls: styles.detractores },
                ].map((b) => (
                  <div key={b.label} className={`${styles.npsBadge} ${b.cls}`}>
                    <div className={styles.npsBadgeValue}>{b.value}</div>
                    <div className={styles.npsBadgeLabel}>{b.label}</div>
                  </div>
                ))}
              </div>
              <div className={styles.npsBar}>
                <div className={styles.npsBarPromotor} />
                <div className={styles.npsBarNeutro} />
                <div className={styles.npsBarDetractor} />
              </div>
            </div>

            {/* Requests */}
            <div className={styles.requestsBox}>
              <div className={styles.sectionMiniLabel}>Solicitudes enviadas esta semana</div>
              <div className={styles.requestsTrackRow}>
                <div className={styles.requestsTrack}>
                  <div className={styles.requestsFill} />
                </div>
                <span className={styles.requestsPct}>84%</span>
              </div>
              <div className={styles.requestsMeta}>
                420 de 500 solicitudes completadas · 3 campañas activas
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
