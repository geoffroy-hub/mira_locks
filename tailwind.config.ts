import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        vert: '#0C3320',
        'vert-clair': '#1B6B45',
        or: '#C9A84C',
        'or-clair': '#E8D080',
        blanc: '#FAFAF8',
        gris: '#F5F3EF',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        rayon: '12px',
        'rayon-lg': '24px',
      },
    },
  },
  plugins: [],
}

export default config
