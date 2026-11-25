import Image from 'next/image'
import Link from 'next/link'
import { RESUME_HREF, SITE_NAME, projects } from '@/content/site'
import { NewTabHint } from './ui'

const crustlogic = projects.find((p) => p.name === 'CrustLogic')

const pill =
  'rounded-xl border border-gray-300 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800'

// The end-of-post card, so a reader who finishes a post has somewhere to go.
export function AuthorCard() {
  return (
    <aside
      aria-label="About the author"
      className="mt-16 rounded-2xl border border-gray-200 p-6 dark:border-gray-800"
    >
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
          <Image src="/headshot.jpg" alt="" fill sizes="56px" className="object-cover" />
        </div>
        <div>
          <p className="font-bold">{SITE_NAME}</p>
          <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
            Backend software engineer in Austin. I build and run CrustLogic, the
            offline-first point of sale behind a family pizzeria in Las Vegas.
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/" className={pill}>
          About me
        </Link>
        <Link href="/blog" className={pill}>
          More writing
        </Link>
        <a href={RESUME_HREF} target="_blank" rel="noopener noreferrer" className={pill}>
          Resume
          <NewTabHint />
        </a>
        {crustlogic && (
          <a href={crustlogic.href} target="_blank" rel="noopener noreferrer" className={pill}>
            CrustLogic
            <NewTabHint />
          </a>
        )}
      </div>
    </aside>
  )
}
