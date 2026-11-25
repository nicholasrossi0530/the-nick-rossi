import type { Metadata } from 'next'
import { PostList } from '@/components/post-list'
import { BLOG_DESCRIPTION as DESCRIPTION } from '@/content/site'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Writing | Nick Rossi',
  description: DESCRIPTION,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Writing | Nick Rossi',
    description: DESCRIPTION,
    url: '/blog',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Nick Rossi' }],
  },
}

export default function BlogIndex() {
  const posts = getAllPosts()
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Writing</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">{DESCRIPTION}</p>

      <div className="mt-10">
        {posts.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400">No posts yet.</p>
        ) : (
          <PostList posts={posts} headingLevel="h2" />
        )}
      </div>
    </div>
  )
}
