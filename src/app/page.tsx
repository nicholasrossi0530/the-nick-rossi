import Image from "next/image";

const EMAIL = "nrossi0530@gmail.com";

const links = [
  { label: "Resume", href: "/Nick-Rossi-Resume.pdf", newTab: true, primary: true },
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nickrossi2/", newTab: true },
  { label: "GitHub", href: "https://github.com/nicholasrossi0530", newTab: true },
  { label: "X", href: "https://x.com/dr__rossi", newTab: true },
  { label: "Instagram", href: "https://www.instagram.com/nickrossi.eth/", newTab: true },
];

const projects = [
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
      "A clean, fast website for a long-running family pizzeria in Las Vegas: menu, ordering, and location for a local business.",
    tags: ["Next.js", "React", "Tailwind"],
    href: "https://www.broadwaypizzerialv.com/",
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
          API and data design through shipping and operating them. Outside of work I build
          open-source products for real users.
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
