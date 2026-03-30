import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Imágenes locales desde /public — no necesitan dominios externos
    unoptimized: false,
  },
}

export default nextConfig
