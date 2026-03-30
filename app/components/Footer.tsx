import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div>
              <div className={styles.logoName}>
                <span>Data</span>
                <span className={styles.logoAccent}>Trackers</span>
              </div>
              <div className={styles.byline}>
                by <span className={styles.bylineAccent}>médano</span>
              </div>
            </div>
            <p>
              DataTrackers te ofrece una solución completa para gestionar y optimizar
              la reputación de tu negocio a través de la administración centralizada
              de reseñas en +30 plataformas.
            </p>
            <div className={styles.socials}>
              <a
                href="https://www.linkedin.com/company/datatrackers"
                className={styles.socialIcon}
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="https://wa.me/5491173616189"
                className={styles.socialIcon}
                aria-label="WhatsApp"
              >
                💬
              </a>
            </div>
          </div>

          {/* Producto */}
          <div>
            <div className={styles.colTitle}>Producto</div>
            <nav className={styles.links}>
              <a href="#genera-resenas">Genera más reseñas</a>
              <a href="#respuestas-ia">Respuestas con IA</a>
              <a href="#analisis">Análisis de keywords</a>
              <a href="#sucursales">Comparativa de sucursales</a>
              <a href="#plataformas">Plataformas</a>
            </nav>
          </div>

          {/* Compañía */}
          <div>
            <div className={styles.colTitle}>Compañía</div>
            <nav className={styles.links}>
              <a href="https://medano.co">Medano Agencia</a>
              <a href="https://calendly.com/datatrackers/demo">Solicitar demo</a>
              <a href="https://medano.co/contacto">Contactar</a>
              <a href="https://www.linkedin.com/company/datatrackers">LinkedIn</a>
              <a href="https://wa.me/5491173616189">WhatsApp</a>
            </nav>
          </div>

          {/* Recursos */}
          <div>
            <div className={styles.colTitle}>Recursos</div>
            <nav className={styles.links}>
              <a href="#">Blog</a>
              <a href="https://app.datatrackers.co/login">Iniciar sesión</a>
              <a href="https://app.datatrackers.co/signup">Crear cuenta</a>
              <a href="#">Política de privacidad</a>
              <a href="#">Términos de uso</a>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2025 DataTrackers · Powered by{' '}
            <a href="https://medano.co" className={styles.copyrightLink}>médano</a>
          </p>
          <nav className={styles.legal}>
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
