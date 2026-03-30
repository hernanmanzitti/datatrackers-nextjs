import type { Metadata } from 'next'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Clientes from './components/Clientes'
import Problemas from './components/Problemas'
import Features from './components/Features'
import Stats from './components/Stats'
import Plataformas from './components/Plataformas'
import Precios from './components/Precios'
import FAQ from './components/FAQ'
import CTAFinal from './components/CTAFinal'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

export const metadata: Metadata = {
  title: 'DataTrackers — Software de Gestión de Reseñas y Reputación Online',
  description:
    'Monitorea, analiza y responde todas tus reseñas desde un solo lugar. Software de reputación online para negocios con múltiples sucursales. IA incluida, setup en 24 horas.',
  keywords: [
    'software gestión reseñas',
    'plataforma monitoreo reputación',
    'gestión reseñas franquicias',
    'reputación online múltiples sucursales',
    'respuestas automáticas reseñas IA',
    'monitoreo reseñas Google',
  ],
  alternates: {
    canonical: 'https://datatrackers.co',
  },
  openGraph: {
    title: 'DataTrackers — Software de Gestión de Reseñas y Reputación Online',
    description:
      'Monitorea, analiza y responde todas tus reseñas desde un solo lugar. IA incluida, setup en 24 horas.',
    url: 'https://datatrackers.co',
    siteName: 'DataTrackers',
    type: 'website',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataTrackers — Software de Gestión de Reseñas',
    description: 'Software de reputación online para negocios con múltiples sucursales.',
  },
}

// ── JSON-LD Schemas ───────────────────────────────────────────
const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DataTrackers',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Software de gestión de reseñas y reputación online para negocios con múltiples sucursales. Monitoreo en +30 plataformas, respuestas con IA y analítica avanzada.',
  url: 'https://datatrackers.co',
  offers: [
    {
      '@type': 'Offer',
      name: 'Essentials',
      price: '99',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '99',
        priceCurrency: 'USD',
        unitCode: 'MON',
      },
    },
    {
      '@type': 'Offer',
      name: 'Growth',
      price: '249',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '249',
        priceCurrency: 'USD',
        unitCode: 'MON',
      },
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '120',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'DataTrackers',
  url: 'https://datatrackers.co',
  logo: 'https://datatrackers.co/logo.png',
  sameAs: ['https://www.linkedin.com/company/datatrackers'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    availableLanguage: 'Spanish',
    url: 'https://wa.me/5491173616189',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'Médano',
    url: 'https://medano.co',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cómo mejora DataTrackers mi SEO local?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'DataTrackers impacta directamente en tu SEO local al aumentar el volumen y la frecuencia de reseñas en Google Business, principal factor de ranking local. Una mayor tasa de respuesta también mejora tu posicionamiento en búsquedas "near me".',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo generar respuestas automáticas con IA?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Nuestra IA analiza el texto y calificación de cada reseña para generar respuestas personalizadas que suenan naturales. Puedes revisar, editar y aprobar antes de publicar, o activar el modo completamente automático.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo comparar el rendimiento de mis sucursales?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. El panel multi-sucursal te permite ver un ranking comparativo con calificación, volumen de reseñas, tasa de respuesta y evolución temporal para cada ubicación. Recibe alertas cuando alguna sucursal baje de un umbral.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Ofrece análisis de reseñas en profundidad?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutamente. DataTrackers analiza el texto de tus reseñas a nivel de palabra clave, detecta temas recurrentes, tendencias de sentimiento y genera insights accionables para mejorar la experiencia del cliente.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Puedo integrar un widget con las reseñas de mi local?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Sí. Puedes embeber un widget personalizable en tu web o landing page que muestre automáticamente tus mejores reseñas de Google, TripAdvisor u otras plataformas, actualizándose en tiempo real.',
      },
    },
    {
      '@type': 'Question',
      name: '¿Ofrecen soporte para integrar DataTrackers?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Todos nuestros planes incluyen onboarding asistido. Un especialista de Médano te acompaña durante el setup inicial, configuración de plataformas y primeras campañas.',
      },
    },
  ],
}

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main>
        <Hero />
        <Clientes />
        <Problemas />
        <Features />
        <Stats />
        <Plataformas />
        <Precios />
        <FAQ />
        <CTAFinal />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
