import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const SITE_URL = 'https://thenickrossi.com'
const TITLE = 'Nick Rossi | Software Engineer'
const DESCRIPTION =
  'Software engineer focused on backend services, APIs, and platform engineering. I build real systems end to end, from API and data design through shipping and operating them.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: 'Nick Rossi',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Nick Rossi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og.jpg'],
    creator: '@dr__rossi',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
