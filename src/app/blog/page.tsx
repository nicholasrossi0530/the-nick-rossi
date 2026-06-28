import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Writing | Nick Rossi',
  description:
    'Engineering notes on backend services, platform engineering, and the homelab.',
  alternates: { canonical: '/blog' },
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })

export default function BlogIndex() {
  const posts = getAllPosts()
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link
        href="/"
        className="text-sm text-gray-500 underline-offset-2 hover:underline"
      >
        &larr; Home
      </Link>
      <h1 className="mt-6 text-3xl font-bold">Writing</h1>
      <p className="mt-2 text-gray-600">
        Engineering notes on backend services, platform engineering, and the homelab.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-gray-500">No posts yet.</p>
      ) : (
        <ul className="mt-10 space-y-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h2 className="text-lg font-bold group-hover:underline">
                    {post.title}
                    {post.draft && (
                      <span className="ml-2 rounded-md bg-gray-900 px-1.5 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wide text-white">
                        draft
                      </span>
                    )}
                  </h2>
                  <time dateTime={post.pubDate} className="text-sm text-gray-500">
                    {fmt(post.pubDate)}
                  </time>
                </div>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  {post.description}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
