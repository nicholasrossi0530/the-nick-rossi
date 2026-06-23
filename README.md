# Nick Rossi Portfolio

Personal portfolio site for Nick Rossi, a software engineer focused on backend services, APIs, and platform engineering.

Live: https://thenickrossi.com

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Deployed on Vercel

## Getting started

Requires Node.js 24 (see `.nvmrc`). With nvm:

```bash
nvm use
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` runs the dev server
- `npm run build` builds for production
- `npm run start` serves the production build
- `npm run lint` runs ESLint

## Structure

- `src/app/layout.tsx` site metadata (title, description, Open Graph, Twitter card)
- `src/app/page.tsx` the single-page content (hero, about, contact, projects)
- `public/` images (cover, headshot, OG) and the resume PDF
