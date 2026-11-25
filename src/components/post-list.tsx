import Link from 'next/link'
import type { PostMeta } from '@/lib/posts'
import { formatDate } from './ui'

// Shared by the home page, the Writing index, and "More writing" under a post.
export function PostList({
  posts,
  headingLevel = 'h3',
}: {
  posts: PostMeta[]
  headingLevel?: 'h2' | 'h3'
}) {
  const Heading = headingLevel
  return (
    <ul className="space-y-8">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block rounded-md">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <Heading className="text-lg font-bold group-hover:underline">
                {post.title}
                {post.draft && (
                  <span className="ml-2 rounded-md bg-gray-900 px-1.5 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wide text-white dark:bg-gray-100 dark:text-gray-900">
                    draft
                  </span>
                )}
              </Heading>
              <time dateTime={post.pubDate} className="text-sm text-gray-600 dark:text-gray-400">
                {formatDate(post.pubDate)}
              </time>
            </div>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              {post.description}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
