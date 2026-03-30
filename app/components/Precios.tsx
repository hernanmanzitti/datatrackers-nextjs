import styles from './Precios.module.css'

const plans = [
  {
    id: 'essentials',
    name: 'Essentials',
    price: '99',
    period: '/mes',
    desc: 'Ideal para negocios locales con 1 a 3 sucursales que quieren comenzar a gestionar su reputación.',
    features: [
      'Hasta 3 sucursales',
      'Monitoreo en +30 plataformas',
      'Respuestas con IA básica',
      'Alertas por email',
      'Informes mensuales',
      'Soporte por email',
    ],
    cta: 'Empezar prueba gratis',
    ctaHref: 'https://calendly.com/datatrackers/demo',
    featured: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '249',
    period: '/mes',
    desc: 'Para cadenas de 4 a 15 sucursales que necesitan analítica avanzada y herramientas de generación de reseñas.',
    features: [
      'Hasta 15 sucursales',
      'Todo lo de Essentials',
      'IA avanzada + personalización',
      'Análisis de keywords',
      'Campañas QR + SMS + Email',
      'Comparativa con competencia',
      'API + integraciones',
      'Soporte prioritario',
    ],
    cta: 'Agenda una Demo',
    ctaHref: 'https://calendly.com/datatrackers/demo',
    featured: true,
    badge: '🔥 Más popular',
  },
  {
    id: 'scale',
    name: 'Scale',
    price: null,
    period: null,
    desc: 'Para franquicias, cadenas grandes y empresas con +15 sucursales o necesidades específicas de integración.',
    features: [
      'Sucursales ilimitadas',
      'Todo lo de Growth',
      'Onboarding dedicado',
      'White-label disponible',
      'SLA garantizado',
      'Account Manager dedicado',
      'Integraciones custom',
    ],
    cta: 'Hablar con ventas',
    ctaHref: 'https://wa.me/5491173616189',
    featured: false,
  },
]

export default function Precios() {
  return (
    <section id="precios" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Planes y precios</span>
          <h2 className="heading-h2">
            Elige el plan <span className="highlight">perfecto</span> para tu negocio
          </h2>
          <p>Todos los planes incluyen soporte personalizado, setup asistido y acceso a más de 30 plataformas.</p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div key={plan.id} className={`${styles.card} ${plan.featured ? styles.featured : ''}`}>
              {plan.badge && <span className={styles.popularBadge}>{plan.badge}</span>}

              <div>
                <div className={`${styles.planName} ${plan.featured ? styles.planNameFeatured : ''}`}>
                  {plan.name}
                </div>
                {plan.price ? (
                  <div className={styles.priceRow}>
                    <span className={styles.currency}>USD</span>
                    <span className={`${styles.priceNumber} ${plan.featured ? styles.priceNumberFeatured : ''}`}>
                      {plan.price}
                    </span>
                    <span className={styles.period}>{plan.period}</span>
                  </div>
                ) : (
                  <div className={styles.priceCustom}>A medida</div>
                )}
                <p className={styles.desc}>{plan.desc}</p>
              </div>

              <div className={styles.divider} />

              <ul className={styles.features}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.feature}>{f}</li>
                ))}
              </ul>

              <div className={styles.cta}>
                <a
                  href={plan.ctaHref}
                  className={plan.featured ? styles.btnFeatured : styles.btnGhost}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
