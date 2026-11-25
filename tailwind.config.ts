import type { Config } from 'tailwindcss'

const config: Config = {
  // Follows the OS setting via prefers-color-scheme.
  darkMode: 'media',
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
export default config
