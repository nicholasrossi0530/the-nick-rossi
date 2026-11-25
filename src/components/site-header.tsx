import Link from 'next/link'
import { RESUME_HREF, SITE_NAME } from '@/content/site'
import { NewTabHint } from './ui'

const navLink =
  'rounded-md px-2 py-1 text-sm text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'

export function SiteHeader() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
        <Link href="/" className="rounded-md text-base font-bold">
          {SITE_NAME}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 sm:gap-3">
            <li>
              <Link href="/#projects" className={navLink}>
                Projects
              </Link>
            </li>
            <li>
              <Link href="/blog" className={navLink}>
                Writing
              </Link>
            </li>
            <li>
              <a
                href={RESUME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={navLink}
              >
                Resume
                <NewTabHint />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
