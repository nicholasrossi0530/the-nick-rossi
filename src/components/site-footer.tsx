import { EMAIL, SITE_NAME, social } from '@/content/site'
import { NewTabHint } from './ui'

const footerLinks = [
  { label: 'Email', href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', href: social.linkedin, newTab: true },
  { label: 'GitHub', href: social.github, newTab: true },
  { label: 'Instagram', href: social.instagram, newTab: true },
  { label: 'RSS', href: '/blog/rss.xml' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-gray-600 sm:flex-row dark:text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} {SITE_NAME}
        </p>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          {footerLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="rounded-sm hover:text-gray-900 hover:underline dark:hover:text-white"
              >
                {l.label}
                {l.newTab && <NewTabHint />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
