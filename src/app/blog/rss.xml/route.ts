import { BLOG_DESCRIPTION, SITE_NAME, SITE_URL } from '@/content/site'
import { getAllPosts } from '@/lib/posts'

export const dynamic = 'force-static'

const escape = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export function GET() {
  const posts = getAllPosts()
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`
      return [
        '    <item>',
        `      <title>${escape(p.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <pubDate>${new Date(p.pubDate).toUTCString()}</pubDate>`,
        `      <description>${escape(p.description)}</description>`,
        ...p.tags.map((t) => `      <category>${escape(t)}</category>`),
        '    </item>',
      ].join('\n')
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${SITE_NAME}: Writing`)}</title>
    <link>${SITE_URL}/blog</link>
    <description>${escape(BLOG_DESCRIPTION)}</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
