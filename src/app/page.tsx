import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/json-ld'
import { PostList } from '@/components/post-list'
import { NewTabHint, SectionHeading, TagList } from '@/components/ui'
import {
  ALTERNATE_NAMES,
  DESCRIPTION,
  EMAIL,
  FOCUS,
  PERSON_ID,
  RESUME_HREF,
  SITE_NAME,
  SITE_URL,
  TAGLINE,
  experience,
  openSource,
  projects,
  social,
} from '@/content/site'
import { getAllPosts } from '@/lib/posts'

const contactLinks = [
  { label: 'Resume', href: RESUME_HREF, newTab: true, primary: true },
  { label: 'Email', href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', href: social.linkedin, newTab: true },
  { label: 'GitHub', href: social.github, newTab: true },
]

const hostname = (href: string) => new URL(href).hostname.replace(/^www\./, '')

// One graph: the Person, the WebSite (so search shows "Nick Rossi" as the site
// name instead of the domain), and the company Nick founded.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      alternateName: ALTERNATE_NAMES,
      givenName: 'Nicholas',
      familyName: 'Rossi',
      url: SITE_URL,
      image: `${SITE_URL}/headshot.jpg`,
      jobTitle: TAGLINE,
      description: DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Austin',
        addressRegion: 'TX',
        addressCountry: 'US',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'Sport Clips Haircuts',
        url: 'https://www.sportclipsinc.com/',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Southern Utah University',
        url: 'https://www.suu.edu/',
      },
      knowsAbout: [
        'Backend engineering',
        'Payments',
        'Caching',
        'Offline-first systems',
        'Event sourcing',
        'Point of sale systems',
        'Go',
        'TypeScript',
        'NestJS',
        'Flutter',
      ],
      sameAs: [social.linkedin, social.github, social.instagram],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['thenickrossi.com', ...ALTERNATE_NAMES],
      url: SITE_URL,
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'Organization',
      name: 'CrustLogic Systems LLC',
      url: social.crustlogic,
      founder: { '@id': PERSON_ID },
    },
  ],
}

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3)

  return (
    <>
      <JsonLd data={structuredData} />

      {/* Hero */}
      <section className="relative h-[42vh] min-h-[280px] w-full">
        <Image
          src="/hero.jpg"
          alt="Nick Rossi standing on a volcanic ridge"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="text-5xl font-bold md:text-6xl">{SITE_NAME}</h1>
          <p className="mt-2 text-xl md:text-2xl">{TAGLINE}</p>
          <p className="mt-1 text-sm text-white/90 md:text-base">{FOCUS}</p>
        </div>
      </section>

      {/* About + contact */}
      <section
        aria-label="About"
        className="mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center"
      >
        <div className="relative -mt-24 mb-4 h-28 w-28 overflow-hidden rounded-full shadow-lg ring-4 ring-white dark:ring-gray-950">
          <Image src="/headshot.jpg" alt="Nick Rossi" fill sizes="112px" className="object-cover" />
        </div>
        <p className="text-lg leading-8">
          I&apos;m Nick (Nicholas) Rossi, a backend software engineer based in the
          Austin, Texas area. I work across the stack with a focus on backend services, APIs, and platform
          engineering (TypeScript, Node, Go, and Flutter), and I like owning systems end
          to end, from API and data design through shipping and operating them. Outside of
          work I built and run CrustLogic, the point of sale behind a family pizzeria in
          Las Vegas.
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {contactLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`inline-block rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  l.primary
                    ? 'border-gray-900 bg-gray-900 text-white hover:bg-gray-700 dark:border-white dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200'
                    : 'border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800'
                }`}
              >
                {l.label}
                {l.newTab && <NewTabHint />}
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section aria-labelledby="projects" className="mx-auto max-w-3xl px-6 pb-16">
        <SectionHeading id="projects">Projects</SectionHeading>
        <ul className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition-shadow hover:shadow-lg dark:border-gray-800 dark:hover:border-gray-600"
              >
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {p.blurb}
                </p>
                <div className="mt-4">
                  <TagList tags={p.tags} label={`${p.name} tech`} />
                </div>
                <span className="mt-4 text-sm font-medium underline underline-offset-2">
                  {hostname(p.href)}
                  <NewTabHint />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Open source */}
      <section aria-labelledby="open-source" className="mx-auto max-w-3xl px-6 pb-16">
        <SectionHeading id="open-source">Open Source</SectionHeading>
        <ul className="space-y-6">
          {openSource.map((o) => (
            <li key={o.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-lg font-bold">
                  <a
                    href={o.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-600 dark:decoration-gray-600 dark:hover:text-gray-300"
                  >
                    {o.name}
                    <NewTabHint />
                  </a>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{o.role}</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                {o.summary}
                {o.writeup && (
                  <>
                    {' '}
                    <Link
                      href={o.writeup}
                      className="rounded-sm font-medium underline underline-offset-2 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      Read the write-up
                    </Link>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Writing */}
      {latestPosts.length > 0 && (
        <section aria-labelledby="writing" className="mx-auto max-w-3xl px-6 pb-16">
          <SectionHeading id="writing">Writing</SectionHeading>
          <PostList posts={latestPosts} />
          <p className="mt-8 text-center">
            <Link
              href="/blog"
              className="rounded-sm text-sm font-medium underline underline-offset-2 hover:text-gray-600 dark:hover:text-gray-300"
            >
              All writing
            </Link>
          </p>
        </section>
      )}

      {/* Experience */}
      <section aria-labelledby="experience" className="mx-auto max-w-3xl px-6 pb-20">
        <SectionHeading id="experience">Experience</SectionHeading>
        <div className="space-y-10">
          {experience.map((job) => (
            <article key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-lg font-bold">
                  {job.role}{' '}
                  <span className="font-normal text-gray-600 dark:text-gray-400">
                    at{' '}
                    <a
                      href={job.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-900 dark:decoration-gray-600 dark:hover:text-white"
                    >
                      {job.company}
                      <NewTabHint />
                    </a>
                    {job.note ? ` (${job.note})` : ''}
                  </span>
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{job.period}</p>
              </div>
              <div className="mt-2">
                <TagList tags={job.tags} label={`${job.company} tech`} />
              </div>
              <p className="mt-3 text-sm leading-6 text-gray-700 dark:text-gray-300">
                {job.summary}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-gray-700 dark:text-gray-300">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
