import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        accent: '#0f62fe',
        'accent-hover': '#0043ce',
        'accent-light': '#dbeafe',
        'text-primary': '#0f172a',
        'text-secondary': '#475569',
        'text-tertiary': '#64748b',
        'border-subtle': '#e2e8f0',
        'surface': '#fbfcfe',
        'surface-alt': '#ffffff',
      },
      fontSize: {
        'display': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h1': ['clamp(1.75rem, 3vw, 2.25rem)', { lineHeight: '1.2' }],
        'h2': ['clamp(1.375rem, 2.5vw, 1.75rem)', { lineHeight: '1.25' }],
        'h3': ['1.25rem', { lineHeight: '1.35' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'sm': ['0.875rem', { lineHeight: '1.5' }],
        'xs': ['0.75rem', { lineHeight: '1.5' }],
      },
      maxWidth: {
        'prose': '860px',
        'content': '1120px',
        'hero': '760px',
      },
      spacing: {
        'section': '6rem',
        'section-sm': '3.5rem',
      },
    },
  },
  plugins: [],
}

export default config
