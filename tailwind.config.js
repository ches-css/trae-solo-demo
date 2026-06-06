/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a0f',
        'bg-secondary': '#12121a',
        'bg-card': '#1a1a24',
        'accent-primary': '#00ff88',
        'accent-secondary': '#6366f1',
        'accent-tertiary': '#8b5cf6',
        'text-primary': '#f0f0f5',
        'text-secondary': '#8a8a9a',
        'text-muted': '#5a5a6a',
        'border': '#2a2a3a',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
