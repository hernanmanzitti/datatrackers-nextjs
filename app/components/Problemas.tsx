import styles from './Problemas.module.css'

const pasos = [
  {
    icon: '📞',
    step: 'Paso 01',
    title: 'Diagnóstico personalizado',
    desc: 'Un asesor de DataTrackers se reunirá contigo para entender todas tus necesidades y la situación actual de tu reputación online.',
  },
  {
    icon: '⚙️',
    step: 'Paso 02',
    title: 'Configuración asistida',
    desc: 'El equipo configurará todos los perfiles donde quieras recolectar reseñas y activará las integraciones con tus sistemas existentes.',
  },
  {
    icon: '📈',
    step: 'Paso 03',
    title: 'Resultados medibles',
    desc: 'Obtén información precisa sobre las opiniones de tus clientes y toma decisiones basadas en datos para aumentar tus ventas.',
  },
]

export default function Problemas() {
  return (
    <section id="problemas" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label section-label--dark">Más reseñas, mejor reputación</span>
          <h2 className={`heading-h2 ${styles.title}`}>
            Soluciona tus <span className="highlight--dark">problemas</span> de reputación
          </h2>
          <p>Potencia tu presencia online y multiplica tus ventas con una gestión inteligente de reseñas.</p>
        </div>

        <div className={styles.grid}>
          {pasos.map((paso) => (
            <div key={paso.step} className={styles.card}>
              <div className={styles.cardIcon}>{paso.icon}</div>
              <span className={styles.cardStep}>{paso.step}</span>
              <h3 className={styles.cardTitle}>{paso.title}</h3>
              <p className={styles.cardDesc}>{paso.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
