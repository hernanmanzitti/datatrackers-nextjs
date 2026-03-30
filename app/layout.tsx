import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#060f24',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://datatrackers.co'),
  title: {
    default: 'DataTrackers — Software de Gestión de Reseñas y Reputación Online',
    template: '%s | DataTrackers',
  },
  description:
    'Monitorea, analiza y responde todas tus reseñas desde un solo lugar. Software de reputación online para negocios con múltiples sucursales. IA incluida, setup en 24 horas.',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
