import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const POSTS_DIR = path.join(process.cwd(), 'src/content/posts')
const showDrafts = process.env.NODE_ENV !== 'production'

export type PostMeta = {
  slug: string
  title: string
  description: string
  pubDate: string // ISO string
  draft: boolean
  tags: string[]
  readingMinutes: number
}

export type Post = PostMeta & { content: string }

function readFile(file: string): Post {
  const slug = file.replace(/\.mdx?$/, '')
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8')
  const { data, content } = matter(raw)
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    pubDate: data.pubDate
      ? new Date(data.pubDate).toISOString()
      : new Date().toISOString(),
    draft: Boolean(data.draft ?? false),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingMinutes: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 230)),
    content,
  }
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => readFile(f))
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => +new Date(b.pubDate) - +new Date(a.pubDate))
    .map(({ content, ...meta }) => meta)
}

export function getPost(slug: string): Post | null {
  const candidates = [`${slug}.mdx`, `${slug}.md`]
  const file = candidates.find((f) => fs.existsSync(path.join(POSTS_DIR, f)))
  return file ? readFile(file) : null
}
