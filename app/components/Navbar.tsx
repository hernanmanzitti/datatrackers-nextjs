'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav id="navbar" className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo imagen */}
        <a href="/" className={styles.logo}>
          <Image
            src="/images/logo-datatrackers.png"
            alt="DataTrackers by médano"
            width={200}
            height={48}
            priority
            className={styles.logoImg}
          />
        </a>

        {/* Nav links */}
        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="#genera-resenas">Funciones</a>
          <a href="#plataformas">Plataformas</a>
          <a href="#precios">Precios</a>
          <a href="#faq">FAQ</a>
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <a href="https://app.datatrackers.co/login" className={styles.login}>
            Iniciar sesión
          </a>
          <a href="https://calendly.com/datatrackers/demo" className="btn btn-primary">
            Agenda una Demo
            <span className="btn-icon">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </nav>
  )
}
