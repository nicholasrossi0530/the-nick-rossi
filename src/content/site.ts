// All page copy and profile data lives here so the components stay presentational.

// The apex domain 308-redirects to www, so www is the canonical origin.
export const SITE_URL = 'https://www.thenickrossi.com'
export const SITE_NAME = 'Nick Rossi'
// The legal first name, so a search for "Nicholas Rossi" can find the site.
export const ALTERNATE_NAMES = ['Nicholas Rossi', 'Nicholas A. Rossi']
// One stable id for the Person entity, shared by every page's structured data.
export const PERSON_ID = 'https://www.thenickrossi.com/#person'
export const EMAIL = 'nrossi0530@gmail.com'
export const RESUME_HREF = '/Nick-Rossi-Resume.pdf'

export const TITLE = 'Nick Rossi | Backend Software Engineer'
export const TAGLINE = 'Backend Software Engineer'
export const FOCUS = 'Payments, caching, and offline-first systems'
export const DESCRIPTION =
  'Backend software engineer in Austin, Texas. I build and operate real systems end to end, from API and data design through shipping and running them, including CrustLogic, the offline-first point of sale behind a family pizzeria in Las Vegas.'

export const BLOG_DESCRIPTION =
  'Engineering notes on backend services, platform engineering, and the homelab.'

export const social = {
  linkedin: 'https://www.linkedin.com/in/nickrossi2/',
  github: 'https://github.com/nicholasrossi0530',
  instagram: 'https://www.instagram.com/the.nickrossi/',
  crustlogic: 'https://www.crustlogic.com/',
}

export type Project = {
  name: string
  blurb: string
  tags: string[]
  href: string
}

export const projects: Project[] = [
  {
    name: 'CrustLogic',
    blurb:
      'An offline-first, event-sourced point of sale I built and run for a family pizzeria in Las Vegas. A Go binary on a mini PC in the shop owns a SQLite event log, a Flutter tablet takes counter orders, and web orders land in the same kitchen queue. The write-up covers the architecture, the hardware, and what broke.',
    tags: ['Go', 'Flutter', 'SQLite', 'Event sourcing', 'Stripe', 'OpenTelemetry'],
    href: 'https://www.crustlogic.com/',
  },
  {
    name: 'Sam Rossi Music',
    blurb:
      'A custom site for jazz drummer Sam Rossi with a bespoke audio experience: a persistent mini-player that survives page navigation, waveform scrubbing with precomputed peaks, OS and lock-screen media controls, and a vinyl record you can drag to scratch through a track. Statically generated with structured data for SEO.',
    tags: ['Next.js', 'TypeScript', 'Web Audio', 'wavesurfer.js', 'Tailwind', 'Vercel'],
    href: 'https://www.samrossimusic.com/',
  },
  {
    name: 'Broadway Pizzeria',
    blurb:
      'The online ordering storefront for a 30-year family pizzeria in Las Vegas, wired into CrustLogic. Orders are priced and staged on the server before hosted checkout, so a paid web order lands in the same kitchen queue as the counter, and a duplicate payment webhook is a no-op.',
    tags: ['Next.js', 'React', 'Tailwind', 'Stripe'],
    href: 'https://www.broadwaypizzerialv.com/',
  },
  {
    name: 'escpos-render',
    blurb:
      'An open-source virtual receipt printer in Go. It reads the raw bytes a point of sale sends to an ESC/POS printer and renders them to deterministic JSON and images, so ticket and receipt layouts can be golden-tested in CI with no printer attached. CrustLogic tests its kitchen tickets against it, and the parser is fuzzed on every pull request.',
    tags: ['Go', 'Golden testing', 'Fuzzing', 'GitHub Actions', 'ESC/POS'],
    href: 'https://github.com/nicholasrossi0530/escpos-render',
  },
  {
    name: 'CivicWatch',
    blurb:
      'An open-source tool that watches small-city meeting portals and alerts residents before a vote, not after. It indexes agendas and, where it can get them, the staff-report packets where the dollar amounts often are. It runs as one Go binary on your own machine. So far it has indexed 6,395 meetings from eight Texas cities, and its published reports are filtered to leave out private residents\' names.',
    tags: ['Go', 'SQLite FTS5', 'Scraping', 'Geocoding', 'Civic tech'],
    href: 'https://github.com/nicholasrossi0530/civicwatch',
  },
]

export type OpenSourceWork = {
  name: string
  role: string
  summary: string
  href: string
  writeup?: string
}

export const openSource: OpenSourceWork[] = [
  {
    name: 'CivicWatch',
    role: 'Author and maintainer, MIT',
    summary:
      'v0.1.0 (December 2026) parses council votes out of published minutes and alerts on rezonings near a home address or bonds over a threshold. Every statistic in its reports is generated from the data, never typed by hand.',
    href: 'https://github.com/nicholasrossi0530/civicwatch',
  },
  {
    name: 'escpos-render',
    role: 'Author and maintainer, MIT',
    summary:
      'v0.2.0 (December 2026) adds a one-call golden assertion package for other projects\' print tests, and bounds rendering so a corrupt fixture fails a test instead of exhausting the CI runner.',
    href: 'https://github.com/nicholasrossi0530/escpos-render',
  },
  {
    name: 'tailscale/tailscale #20277',
    role: 'Contributor, merged July 2026',
    summary:
      'Replaced most of containerboot\'s private environment-variable helpers with standard library calls, and added def.LookupEnv for the one setting where empty and unset mean different things. Five review rounds with a Tailscale engineer.',
    href: 'https://github.com/tailscale/tailscale/pull/20277',
    writeup: '/blog/from-homelab-to-tailscale-contributor',
  },
]

export type Job = {
  role: string
  company: string
  href: string
  note?: string
  period: string
  tags: string[]
  summary: string
  points: string[]
}

export const experience: Job[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Sport Clips Haircuts',
    href: 'https://www.sportclipsinc.com/',
    period: 'Apr 2025 to Present',
    tags: ['TypeScript', 'NestJS', 'Node.js', 'Redis', 'Flutter', 'React', 'Azure DevOps'],
    summary:
      'I build and operate the Online Check-In platform end to end across a Flutter mobile app, a TypeScript and NestJS middleware layer, and a React web client, the system more than 1,800 Sport Clips franchise locations use to run their real-time customer lineups. Rated Exceeds Expectations in three consecutive reviews and promoted from Software Engineer II to Senior in December 2026, with 154 merged pull requests in 2026.',
    points: [
      'Took a shared Redis cache from my own proposal to production in front of a rate-limited third-party system the whole business depends on: a poller behind a distributed lock, fallback to the source on misses, recovery when the lock holder dies mid-run, and metrics on every layer. It cut upstream calls about 80% at a 99.9% hit rate.',
      'Cut mobile app cold-start time by 76% (roughly 7.5s to 1.8s) with six client-side fixes and no backend changes. The largest was a viewport bug sending screen pixels instead of geographic degrees, which had been forcing the store API to scan thousands of locations on every launch.',
      'Traced a production bug that left map pins untappable to nine distinct root causes across Flutter, native iOS, and native Android, fixed in a single, fully documented pull request.',
      'Blocked a data-source switch that would have silently renamed 1,314 stores, by comparing both sources across the full 1,800+ store footprint and bringing the evidence to Product.',
      'Rebuilt the Azure DevOps pipelines around parallelism and change detection, cutting mobile release time 46% and web and middleware runtime 31%, with no added infrastructure cost.',
    ],
  },
  {
    role: 'Founder and Engineer',
    company: 'CrustLogic Systems LLC',
    href: 'https://www.crustlogic.com/',
    note: 'side project',
    period: 'May 2026 to Present',
    tags: ['Go', 'Flutter', 'SQLite', 'Stripe', 'Next.js', 'Docker'],
    summary:
      'An offline-first, event-sourced point of sale and online ordering system I built solo. It runs a 30-year family pizzeria in Las Vegas, its first paying customer. I founded the LLC and own the product, architecture, deployment, and on-site install.',
    points: [
      "Runs the store's counter, phone, and online orders in production: more than 3,000 orders in October 2026, with in-store card payments on Stripe Terminal and online payments through Stripe Connect.",
      'Reconciled the money path both ways: across 20 business days, all 1,459 Stripe charges matched a payment in the event log and every logged card payment matched a charge, with zero duplicates, zero disputes, and zero unpaid orders.',
      'Architected it offline-first in Go: a local SQLite event log is authoritative during service, so the tablets keep taking orders and printing kitchen tickets through internet outages.',
      'Built the operations layer for a remote, single-operator deployment: continuous delivery to the on-site server over Tailscale, over-the-air tablet patches, off-site log replication, and an uptime heartbeat that pages when online ordering goes down.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Laguna Games',
    href: 'https://lagunalabs.co/',
    period: 'Jan 2024 to Aug 2024',
    tags: ['Python', 'GraphQL', 'Solidity'],
    summary:
      'Built and shipped Solidity smart contracts and Python tooling for Crypto Unicorns, a web3 game, and led its migration onto a purpose-built gaming chain.',
    points: [
      'Led the migration of dozens of smart contracts from Polygon to Xai, an Arbitrum-based L3 chain designed for web3 games.',
      'Built a cross-chain asset bridge holding over $12M in total value locked. The migration drove a 90% increase in daily active users and over 900k transactions.',
      'Created Python-based deployment and scripting tooling that streamlined the contract development and release process.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'nameless',
    href: 'https://www.linkedin.com/company/stealthtest-by-nameless/',
    note: 'acquired by Hashlock',
    period: 'Sep 2021 to Nov 2023',
    tags: ['Node.js', 'Express', 'React', 'Next.js', 'GCP', 'Kubernetes', 'Solidity'],
    summary:
      'Founding engineer at an early-stage blockchain developer-tools startup, building StealthTest, an end-to-end platform for spinning up and testing applications in virtual chain environments. The product was later acquired by Hashlock.',
    points: [
      'Built the full-stack application on Node.js, Express, and React, backed by microservices on GCP.',
      'Built a Next.js dashboard for managing Kubernetes-based virtual chain environments, and owned deployment and hosting end to end.',
      'Developed and deployed Solidity smart contracts on EVM chains as in-platform demo applications.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'AT&T',
    href: 'https://www.att.com/',
    period: 'Jan 2018 to Sep 2021',
    tags: ['Node.js', 'Express', 'React'],
    summary:
      'Full-stack engineer on the Node.js and React microservices behind att.com, serving millions of users daily on an agile team distributed across time zones.',
    points: [
      'Shipped features across the wireless buyflow, product catalog, and marketing pages, the highest-traffic surfaces of att.com.',
      'Built the California Consumer Privacy Act (CCPA) compliance portal, supporting a legally mandated customer privacy workflow.',
    ],
  },
  {
    role: 'Computer Science Intern',
    company: 'Hill Air Force Base',
    href: 'https://www.hill.af.mil/',
    period: 'May 2017 to Aug 2017',
    tags: ['C#'],
    summary:
      'Summer C# development on defense GPS and cryptographic-key projects with a focus on security hardening.',
    points: [
      'Wrote C# for GPS and crypto-key systems with an emphasis on security hardening. Held a Secret-level clearance.',
    ],
  },
]
