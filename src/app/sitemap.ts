import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'
import { getAllPosts } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()
  const latest = posts[0]?.pubDate ?? new Date().toISOString()

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: latest, changeFrequency: 'monthly', priority: 0.8 },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.pubDate,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]
}
