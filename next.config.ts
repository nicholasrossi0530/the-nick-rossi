import type { NextConfig } from 'next'

// Baseline security headers. HSTS restates Vercel's default with includeSubDomains
// (no preload: joining the browser preload list is hard to undo).
// No CSP yet: Next inlines scripts for hydration, so a useful policy needs
// nonces, which would force every page to render dynamically.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  // No popups or cross-origin windows on this site, so full isolation costs nothing.
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
