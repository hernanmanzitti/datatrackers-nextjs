import Image from 'next/image'
import styles from './Clientes.module.css'

const logos = [
  { src: '/logos/clientes_logo_kansas.png',      alt: 'Kansas Grill & Bar' },
  { src: '/logos/clientes_logo_hb.png',          alt: 'Hospital Británico' },
  { src: '/logos/clientes_logo_medicus.png',      alt: 'Medicus' },
  { src: '/logos/clientes_logo_outback.png',      alt: 'Outback Steakhouse' },
  { src: '/logos/clientes_logo_ar_holdings.png',  alt: 'AR Holdings' },
  { src: '/logos/clientes_logo_otamendi.png',     alt: 'Sanatorio Otamendi' },
  { src: '/logos/clientes_logo_jr.png',           alt: 'Johnny Rockets' },
  { src: '/logos/clientes_logo_boreal.png',       alt: 'Boreal' },
  { src: '/logos/clientes_logo_faro.png',         alt: 'Grupo Faro Verde' },
  { src: '/logos/clientes_logo_assistravel.png',  alt: 'Assistravel' },
  { src: '/logos/clientes_logo_nexus.png',        alt: 'Nexus Sports' },
  { src: '/logos/clientes_logo_unicomer.png',     alt: 'Grupo Unicomer' },
  { src: '/logos/clientes_logo_mulen.png',        alt: 'Mulen Tandil' },
  { src: '/logos/clientes_logo_petrotandil.png',  alt: 'Petrotandil' },
  { src: '/logos/clientes_logo_la_delfina.png',   alt: 'La Delfina' },
]

export default function Clientes() {
  // Duplicamos para el loop infinito seamless
  const track = [...logos, ...logos]

  return (
    <section id="clientes" className={styles.clientes}>
      <div className={styles.header}>
        <p className={styles.label}>Empresas que confían en DataTrackers</p>
      </div>
      <div className={styles.trackWrapper}>
        <div className={styles.track}>
          {track.map((logo, i) => (
            <div key={`${logo.alt}-${i}`} className={styles.logoItem}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={140}
                height={48}
                className={styles.logoImg}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
