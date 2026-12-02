import type { MetadataRoute } from 'next'
import { getAllSlugs } from '@/lib/gallery-data'
import { SITE_URL } from '@/lib/site'

const STATIC_ROUTES = [
  '/',
  '/about',
  '/category/cakes',
  '/category/boxes',
  '/category/desserts',
  '/category/special',
  '/size-guide',
  '/bento-size-guide',
  '/bow-tie-size-guide',
  '/crown-cakes-size-guide',
  '/mug-cakes-size-guide',
  '/number-size-guide',
  '/rectangular-size-guide',
  '/accessibility',
  '/privacy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...STATIC_ROUTES, ...getAllSlugs().map((slug) => `/gallery/${slug}`)]
  return routes.map((route) => ({
    url: route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route.startsWith('/category') ? 0.8 : 0.6,
  }))
}
