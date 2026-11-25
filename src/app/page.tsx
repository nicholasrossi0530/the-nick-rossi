import Image from "next/image";

const EMAIL = "nrossi0530@gmail.com";

const links = [
  { label: "Resume", href: "/Nick-Rossi-Resume.pdf", newTab: true, primary: true },
  { label: "Writing", href: "/blog" },
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nickrossi2/", newTab: true },
  { label: "GitHub", href: "https://github.com/nicholasrossi0530", newTab: true },
  { label: "X", href: "https://x.com/dr__rossi", newTab: true },
  { label: "Instagram", href: "https://www.instagram.com/nickrossi.eth/", newTab: true },
];

const projects = [
  {
    name: "CrustLogic",
    blurb:
      "An offline-first, event-sourced point of sale I built and run for a family pizzeria in Las Vegas. A Go binary on a mini PC in the shop owns a SQLite event log, a Flutter tablet takes counter orders, and web orders land in the same kitchen queue. The write-up covers the architecture, the hardware, and what broke.",
    tags: ["Go", "Flutter", "SQLite", "Event sourcing", "Stripe", "Docker"],
    href: "https://www.crustlogic.com/",
  },
  {
    name: "Sam Rossi Music",
    blurb:
      "A custom site for jazz drummer Sam Rossi with a bespoke audio experience: a persistent mini-player that survives page navigation, waveform scrubbing with precomputed peaks, OS and lock-screen media controls, and a vinyl record you can drag to scratch through a track. Statically generated with structured data for SEO.",
    tags: ["Next.js", "TypeScript", "Web Audio", "wavesurfer.js", "Tailwind", "Vercel"],
    href: "https://www.samrossimusic.com/",
  },
  {
    name: "Kingdom of Crowns",
    blurb:
      "A dashboard for the Kingdom of Crowns NFT project that reads on-chain data to track owners and completed sets, giving collectors and the project a simple view of progress.",
    tags: ["Next.js", "TypeScript", "wagmi", "ethers.js", "Tailwind"],
    href: "https://www.kingdomofcrowns.xyz/",
  },
  {
    name: "Broadway Pizzeria",
    blurb:
      "The online ordering storefront for a 30-year family pizzeria in Las Vegas, wired into CrustLogic. Orders are priced and staged on the server before hosted checkout, so a paid web order lands in the same kitchen queue as the counter, and a duplicate payment webhook is a no-op.",
    tags: ["Next.js", "React", "Tailwind", "Stripe"],
    href: "https://www.broadwaypizzerialv.com/",
  },
];

const experience = [
  {
    role: "Software Engineer II",
    company: "Sport Clips Haircuts",
    href: "https://www.sportclipsinc.com/",
    note: "",
    period: "Apr 2025 to Present",
    tags: ["TypeScript", "NestJS", "Node.js", "Redis", "Flutter", "React", "Azure DevOps"],
    summary:
      "I build and operate the Online Check-In (OLCI) platform end to end across a Flutter mobile app, a TypeScript and NestJS middleware layer, and a React web client, the system more than 1,800 Sport Clips franchise locations use to run their real-time customer lineups. My work centers on middleware architecture, mobile performance, and the CI/CD that ships all three clients. I have been rated Exceeds Expectations in three consecutive reviews.",
    points: [
      "Took a shared Redis cache from my own proposal to production in front of a rate-limited third-party system the whole business depends on: a poller behind a distributed lock, fallback to the source on misses, recovery when the lock holder dies mid-run, and metrics on every layer. It cut upstream calls about 80% at a 99.9% hit rate, and I re-planned the remaining phases when production data showed a cheaper path.",
      "Cut mobile app cold-start time by 76% (roughly 7.5s to 1.8s) with six client-side fixes and no backend changes. The largest was a viewport bug sending screen pixels instead of geographic degrees, which had been forcing the store API to scan thousands of locations on every launch.",
      "Diagnosed and resolved a production bug that left map pins untappable on the store locator, tracing nine distinct root causes spanning Flutter, native iOS, and native Android in a single, fully documented pull request.",
      "Re-architected stylist wait times from a single shared model into accurate per-client times, collapsing two endpoints into one consolidated API and fixing five follow-on regressions across web and mobile after launch.",
      "Drove a middleware-first refactor of stylist display logic across all three clients, extracting it into a shared library to eliminate long-standing platform inconsistencies.",
      "Led the Map Pin project end to end: fixed a high-visibility map-render flicker bug in production and shipped real-time, context-aware store status indicators (Closing Soon, Opens Soon, lineup full).",
      "Rebuilt the Azure DevOps pipelines around parallelism and change detection, cutting mobile build time 43% and release time 46%, and web and middleware runtime 31%, with no added infrastructure cost.",
      "Designed a feature-flagged store-name normalization service validated against the full 1,800+ store footprint, and blocked a data-source switch that would have silently renamed 1,314 stores.",
      "Scoped and wrote every ticket for a director-requested Twilio messaging opt-out feature, had the team review them before estimation, and led its delivery through another engineer as reviewer.",
      "One of the team's highest-volume contributors: 154 merged pull requests in 2026 and code review at roughly 2.5 to 3 times the team average.",
    ],
  },
  {
    role: "Founder and Engineer",
    company: "CrustLogic Systems LLC",
    href: "https://www.crustlogic.com/",
    note: "side project",
    period: "May 2026 to Present",
    tags: ["Go", "Flutter", "SQLite", "Stripe", "Next.js", "Docker"],
    summary:
      "An offline-first, event-sourced point of sale and online ordering system I built solo. It runs a 30-year family pizzeria in Las Vegas, its first paying customer. I founded the LLC and own the product, architecture, deployment, and on-site install.",
    points: [
      "Runs the store's counter, phone, and online orders in production: more than 3,000 orders in October 2026, with in-store card payments on Stripe Terminal and online payments through Stripe Connect.",
      "Reconciled the money path both ways: across 20 business days, all 1,459 Stripe charges matched a payment in the event log and every logged card payment matched a charge, with zero duplicates, zero disputes, and zero unpaid orders.",
      "Architected it offline-first in Go: a local SQLite event log is authoritative during service, so the tablets keep taking orders and printing kitchen tickets through internet outages.",
      "Built the operations layer for a remote, single-operator deployment: continuous delivery to the on-site server over Tailscale, over-the-air tablet patches, off-site log replication, and an uptime heartbeat that pages when online ordering goes down.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Laguna Games",
    href: "https://lagunalabs.co/",
    note: "",
    period: "Jan 2024 to Aug 2024",
    tags: ["Python", "GraphQL", "Solidity"],
    summary:
      "Built and shipped Solidity smart contracts and Python tooling for Crypto Unicorns, a web3 game, and led its migration onto a purpose-built gaming chain.",
    points: [
      "Led the migration of dozens of smart contracts from Polygon to Xai, an Arbitrum-based L3 chain designed for web3 games.",
      "Built a cross-chain asset bridge holding over $12M in total value locked. The migration drove a 90% increase in daily active users and over 900k transactions.",
      "Created Python-based deployment and scripting tooling that streamlined the contract development and release process.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "nameless",
    href: "https://www.linkedin.com/company/stealthtest-by-nameless/",
    note: "acquired by Hashlock",
    period: "Sep 2021 to Nov 2023",
    tags: ["Node.js", "Express", "React", "Next.js", "GCP", "Kubernetes", "Solidity"],
    summary:
      "Founding engineer at an early-stage blockchain developer-tools startup, building StealthTest, an end-to-end platform for spinning up and testing applications in virtual chain environments. The product was later acquired by Hashlock.",
    points: [
      "Built the full-stack application on Node.js, Express, and React, backed by microservices on GCP.",
      "Built a Next.js dashboard for managing Kubernetes-based virtual chain environments, and owned deployment and hosting end to end.",
      "Developed and deployed Solidity smart contracts on EVM chains as in-platform demo applications.",
    ],
  },
  {
    role: "Software Engineer",
    company: "AT&T",
    href: "https://www.att.com/",
    note: "",
    period: "Jan 2018 to Sep 2021",
    tags: ["Node.js", "Express", "React"],
    summary:
      "Full-stack engineer on the Node.js and React microservices behind att.com, serving millions of users daily on an agile team distributed across time zones.",
    points: [
      "Shipped features across the wireless buyflow, product catalog, and marketing pages, the highest-traffic surfaces of att.com.",
      "Built the California Consumer Privacy Act (CCPA) compliance portal, supporting a legally mandated customer privacy workflow.",
    ],
  },
  {
    role: "Computer Science Intern",
    company: "Hill Air Force Base",
    href: "https://www.hill.af.mil/",
    note: "",
    period: "May 2017 to Aug 2017",
    tags: ["C#"],
    summary:
      "Summer C# development on defense GPS and cryptographic-key projects with a focus on security hardening.",
    points: [
      "Wrote C# for GPS and crypto-key systems with an emphasis on security hardening. Held a Secret-level clearance.",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[42vh] min-h-[280px] w-full">
        <Image
          src="/hero.jpg"
          alt="Nick Rossi standing on a volcanic ridge"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h1 className="text-5xl font-bold text-white md:text-6xl">Nick Rossi</h1>
          <p className="mt-2 text-xl text-white/90 md:text-2xl">Software Engineer</p>
        </div>
      </section>

      {/* About + contact */}
      <section className="mx-auto flex max-w-2xl flex-col items-center px-6 py-12 text-center">
        <div className="relative -mt-24 mb-4 h-28 w-28 overflow-hidden rounded-full shadow-lg ring-4 ring-white">
          <Image src="/headshot.jpg" alt="Nick Rossi" fill sizes="112px" className="object-cover" />
        </div>
        <p className="text-lg leading-8">
          I&apos;m a software engineer based in the Austin, Texas area. I work across the
          stack with a focus on backend services, APIs, and platform engineering
          (TypeScript, Node, Go, and Flutter), and I like owning systems end to end, from
          API and data design through shipping and operating them. Outside of work I built
          and run CrustLogic, the point of sale behind a family pizzeria in Las Vegas.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                l.primary
                  ? "border-gray-900 bg-gray-900 text-white hover:bg-gray-700"
                  : "border-gray-300 hover:bg-gray-100"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-3xl px-6 pb-12">
        <h2 className="mb-8 text-center text-3xl font-bold">Experience</h2>
        <div className="space-y-8">
          {experience.map((job) => (
            <div key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-lg font-bold">
                  {job.role}{" "}
                  <span className="font-normal text-gray-500">
                    at{" "}
                    <a
                      href={job.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-gray-300 underline-offset-2 transition-colors hover:text-gray-900"
                    >
                      {job.company}
                    </a>
                    {job.note ? ` (${job.note})` : ""}
                  </span>
                </h3>
                <span className="text-sm text-gray-500">{job.period}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-gray-300 px-2.5 py-0.5 text-xs text-gray-500"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {job.summary ? (
                <p className="mt-3 text-sm leading-6 text-gray-700">{job.summary}</p>
              ) : null}
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-gray-700">
                {job.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="mb-8 text-center text-3xl font-bold">Projects</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col rounded-2xl border border-gray-200 p-5 transition-shadow hover:shadow-lg"
            >
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-gray-600">{p.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-gray-300 px-2.5 py-0.5 text-xs text-gray-500"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-4 text-sm font-medium underline">Visit site</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
