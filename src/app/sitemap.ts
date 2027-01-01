import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/site'
import { getAllPosts } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/work', '/workshop-guide', '/updates', '/about', '/action', '/privacy'].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  const postRoutes = getAllPosts().map((post) => ({
    url: `${SITE_URL}/updates/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : undefined,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...postRoutes]
}
