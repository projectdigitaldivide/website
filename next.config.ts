import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/numbers', destination: '/work', permanent: true },
      { source: '/workshop', destination: '/work#workshop', permanent: true },
      { source: '/curriculum', destination: '/work#workshop', permanent: true },
      { source: '/newsletter', destination: '/updates', permanent: true },
      {
        source: '/newsletter/alvin-isd-100-laptops',
        destination: '/updates/introducing-project-digital-divide',
        permanent: true,
      },
      {
        source: '/updates/alvin-isd-100-laptops',
        destination: '/updates/introducing-project-digital-divide',
        permanent: true,
      },
      { source: '/newsletter/:slug', destination: '/updates/:slug', permanent: true },
      { source: '/get-involved', destination: '/action', permanent: true },
      { source: '/donate', destination: '/action#donate', permanent: true },
      { source: '/volunteer', destination: '/action#volunteer', permanent: true },
      { source: '/request', destination: '/action#request', permanent: true },
    ]
  },
}

export default nextConfig
