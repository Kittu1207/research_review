/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        desk: '#101820',
        panel: '#171F29',
        panelRaised: '#1E2733',
        brass: '#C6A15B',
        brassDim: '#8C7440',
        cream: '#EDEAE1',
        muted: '#8B94A3',
        paper: '#F7F3EA',
        paperInk: '#221D14',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
};
