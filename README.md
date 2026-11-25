# thenickrossi.com

My personal site: who I am, what I've built, and what I write. Live at [www.thenickrossi.com](https://www.thenickrossi.com).

It's a small site and I keep it that way on purpose. Every page prerenders to static HTML at build time, there is no database, no CMS and no client-side state, and posts are MDX files in the repo. The interesting engineering lives in the projects it links to ([CrustLogic](https://www.crustlogic.com/), [Sam Rossi Music](https://www.samrossimusic.com/)); this repo's job is to be fast, accessible, easy to find, and easy to update.

## Stack

- **Next.js 16** (App Router, React Server Components, fully static output)
- **React 19** and **TypeScript**
- **Tailwind CSS 3**, with dark mode following the OS setting
- **MDX** via `next-mdx-remote` and `gray-matter` for posts
- **Vercel** for hosting and Web Analytics

## Running it

Requires Node 24 (pinned in `.nvmrc`) and npm. The repo uses npm only (`packageManager` in `package.json`, one `package-lock.json`).

```bash
nvm use
npm ci
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server. Draft posts are visible here. |
| `npm run build` | Production build. Drafts are excluded. |
| `npm run start` | Serves the production build. |
| `npm run lint` | ESLint (`eslint-config-next` core web vitals rules). |

## Layout

```
src/
  app/
    layout.tsx               shared header, footer, skip link, site metadata
    page.tsx                 home: intro, projects, latest writing, experience
    blog/page.tsx            writing index
    blog/[slug]/page.tsx     a post, its author card, and "More writing"
    blog/[slug]/opengraph-image.tsx   generated share card per post
    blog/rss.xml/route.ts    RSS feed
    sitemap.ts, robots.ts    generated sitemap.xml and robots.txt
  components/                header, footer, post list, author card, JSON-LD, small UI pieces
  content/
    site.ts                  all profile copy: projects, experience, links
    posts/*.mdx              posts
  lib/posts.ts               reads and sorts posts from disk
public/                      images and the resume PDF
next.config.ts               security headers
```

Copy lives in `src/content/site.ts`, so updating a job, a project, or a link is a data change, not a component change.

## Writing a post

Add `src/content/posts/<slug>.mdx`:

```mdx
---
title: "Post title"
description: "One or two sentences. Used in lists, search results, RSS, and share cards."
pubDate: 2026-12-01
tags: [go, crustlogic]
draft: true
---

Body in Markdown or MDX.
```

`draft: true` shows the post in `npm run dev` with a badge and hides it from production builds, the sitemap and the feed. Remove the flag to publish. The post automatically appears on the home page, the Writing index, the sitemap, and the RSS feed, and gets its own share image.

## SEO

- Canonical URLs on every page, against `https://www.thenickrossi.com` (the apex domain redirects there).
- `sitemap.xml`, `robots.txt`, and an RSS feed at `/blog/rss.xml`, advertised in the page head.
- JSON-LD: `Person` on the home page, `BlogPosting` on each post.
- Open Graph and Twitter cards site-wide, with a generated image per post.

## Accessibility

- A skip link to the main content, landmark regions, and one `h1` per page with headings in order.
- A visible keyboard focus ring on every interactive element.
- Links that open a new tab say so to screen readers.
- Lists are real lists, tags included, and wide code blocks can be scrolled from the keyboard.
- Dark mode follows `prefers-color-scheme`, and smooth scrolling turns off under `prefers-reduced-motion`.

## Security

`next.config.ts` sends HSTS with `includeSubDomains`, `Cross-Origin-Opener-Policy: same-origin`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, and a restrictive `Permissions-Policy`, and drops `X-Powered-By`. External links use `rel="noopener noreferrer"`. There's no Content Security Policy yet: Next inlines its hydration scripts, so a useful policy needs nonces, and nonces force every page to render on request instead of being served static.

## Deploying

Pushing to `main` deploys to production on Vercel. Pull requests get preview deployments.
