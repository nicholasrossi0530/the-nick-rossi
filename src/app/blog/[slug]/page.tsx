import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { AuthorCard } from '@/components/author-card'
import { JsonLd } from '@/components/json-ld'
import { PostList } from '@/components/post-list'
import { TagList, formatDate } from '@/components/ui'
import { mdxComponents } from '@/components/mdx'
import { PERSON_ID, SITE_NAME, SITE_URL } from '@/content/site'
import { getAllPosts, getPost } from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  // The share image comes from ./opengraph-image.tsx.
  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: `/blog/${slug}`,
      publishedTime: post.pubDate,
      authors: [SITE_NAME],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || (post.draft && process.env.NODE_ENV === 'production')) notFound()

  const morePosts = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate,
    url: `${SITE_URL}/blog/${slug}`,
    image: `${SITE_URL}/blog/${slug}/opengraph-image`,
    keywords: post.tags.join(', '),
    author: { '@type': 'Person', '@id': PERSON_ID, name: SITE_NAME, url: SITE_URL },
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <JsonLd data={articleJsonLd} />
      <article>
        <header>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">{post.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-gray-600 dark:text-gray-400">
            <time dateTime={post.pubDate}>{formatDate(post.pubDate)}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readingMinutes} min read</span>
            <TagList tags={post.tags.map((t) => `#${t}`)} label="Tags" />
          </div>
        </header>
        <div className="mt-8">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </article>

      <AuthorCard />

      {morePosts.length > 0 && (
        <section aria-labelledby="more-writing" className="mt-12">
          <h2 id="more-writing" className="mb-6 text-xl font-bold">
            More writing
          </h2>
          <PostList posts={morePosts} />
        </section>
      )}
    </div>
  )
}
