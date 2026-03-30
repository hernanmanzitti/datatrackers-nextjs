import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://datatrackers.co'

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    // Fase 3 — agregar cuando se creen estas rutas
    // { url: `${baseUrl}/para-franquicias`, ... },
    // { url: `${baseUrl}/para-retail`, ... },
    // { url: `${baseUrl}/para-salud`, ... },
    // { url: `${baseUrl}/vs/birdeye`, ... },
    // { url: `${baseUrl}/vs/podium`, ... },
    // { url: `${baseUrl}/blog`, ... },
  ]
}
