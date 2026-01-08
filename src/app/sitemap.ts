import { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  // Define all routes
  const routes = [
    '',
    '/services',
    '/pricing',
    '/about',
    '/contact',
    '/security',
    '/legal/terms',
    '/legal/privacy',
    '/legal/cookies',
    '/legal/refund',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/legal') ? 0.3 : 0.8,
  }))
}
