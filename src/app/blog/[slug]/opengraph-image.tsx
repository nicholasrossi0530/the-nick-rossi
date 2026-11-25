import { ImageResponse } from 'next/og'
import { getAllPosts, getPost } from '@/lib/posts'
import { formatDate } from '@/components/ui'

// A per-post share card, so a shared post shows its title instead of the site photo.
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Nick Rossi: Writing'

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  const title = post?.title ?? 'Writing'

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#030712',
          color: '#f9fafb',
        }}
      >
        <div style={{ fontSize: 28, color: '#9ca3af', display: 'flex' }}>
          thenickrossi.com / writing
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.15, display: 'flex' }}>
          {title}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 28,
            color: '#d1d5db',
          }}
        >
          <span>Nick Rossi, Backend Software Engineer</span>
          <span>{post ? formatDate(post.pubDate) : ''}</span>
        </div>
      </div>
    ),
    size,
  )
}
