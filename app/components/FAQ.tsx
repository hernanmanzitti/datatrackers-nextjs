import styles from './FAQ.module.css'

const faqs = [
  {
    q: '¿Cómo mejora DataTrackers mi SEO local?',
    a: 'DataTrackers impacta directamente en tu SEO local al aumentar el volumen y la frecuencia de reseñas en Google Business, principal factor de ranking local. Una mayor tasa de respuesta también mejora tu posicionamiento en búsquedas "near me".',
  },
  {
    q: '¿Puedo generar respuestas automáticas con IA?',
    a: 'Sí. Nuestra IA analiza el texto y calificación de cada reseña para generar respuestas personalizadas que suenan naturales. Puedes revisar, editar y aprobar antes de publicar, o activar el modo completamente automático.',
  },
  {
    q: '¿Ofrece análisis de reseñas en profundidad?',
    a: 'Absolutamente. DataTrackers analiza el texto de tus reseñas a nivel de palabra clave, detecta temas recurrentes, tendencias de sentimiento y genera insights accionables para mejorar la experiencia del cliente.',
  },
  {
    q: '¿Puedo comparar el rendimiento de mis sucursales?',
    a: 'Sí. El panel multi-sucursal te permite ver un ranking comparativo con calificación, volumen de reseñas, tasa de respuesta y evolución temporal para cada ubicación. Recibe alertas cuando alguna sucursal baje de un umbral.',
  },
  {
    q: '¿Puedo integrar un widget con las reseñas de mi local?',
    a: 'Sí. Puedes embeber un widget personalizable en tu web o landing page que muestre automáticamente tus mejores reseñas de Google, TripAdvisor u otras plataformas, actualizándose en tiempo real.',
  },
  {
    q: '¿Ofrecen soporte para integrar DataTrackers?',
    a: 'Todos nuestros planes incluyen onboarding asistido. Un especialista de Médano te acompaña durante el setup inicial, configuración de plataformas y primeras campañas. El soporte continúa según el plan contratado.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label section-label--dark">Tenemos respuestas</span>
          <h2 className="heading-h2" style={{ color: 'var(--color-text-dark)' }}>
            <span className="highlight--dark">Preguntas</span> frecuentes
          </h2>
          <p>Si eres nuevo o tienes preguntas, esta guía te ayudará a comprender mejor DataTrackers y sus características.</p>
        </div>

        <div className={styles.grid}>
          {faqs.map((faq) => (
            <details key={faq.q} className={styles.item}>
              <summary className={styles.question}>
                {faq.q}
                <span className={styles.toggle}>+</span>
              </summary>
              <div className={styles.answer}>{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
