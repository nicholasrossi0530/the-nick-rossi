import type { ReactNode } from 'react'

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-gray-300 px-2.5 py-0.5 text-xs text-gray-600 dark:border-gray-700 dark:text-gray-400">
      {children}
    </span>
  )
}

export function TagList({ tags, label }: { tags: string[]; label: string }) {
  if (tags.length === 0) return null
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  )
}

// Visually hidden hint for links that open a new tab.
export function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-8 scroll-mt-20 text-center text-3xl font-bold">
      {children}
    </h2>
  )
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
