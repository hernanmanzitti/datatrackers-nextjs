import styles from './Stats.module.css'

const stats = [
  { number: '+30',  label: 'plataformas monitoreadas sin límites' },
  { number: '99%',  label: 'tasa de respuesta automatizada con IA' },
  { number: '+16K', label: 'reseñas gestionadas por nuestros clientes' },
  { number: '24h',  label: 'tiempo máximo de configuración inicial' },
]

export default function Stats() {
  return (
    <section id="stats" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((s) => (
            <div key={s.number} className={styles.item}>
              <div className={styles.number}>{s.number}</div>
              <div className={styles.label}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
