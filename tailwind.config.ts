import typography from '@tailwindcss/typography';

export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#333',
            a: { color: '#3b82f6', '&:hover': { color: '#2563eb' } },
          },
          pre: {
            backgroundColor: '#f3f4f6',
            color: '#1f2937',
          },
          'pre code': {
            backgroundColor: 'transparent',
            color: 'inherit',
          },
          code: {
            backgroundColor: '#f3f4f6',
            color: '#e11d48',
            padding: '0.2rem 0.4rem',
            borderRadius: '0.25rem',
            fontWeight: '400',
          },
          'code::before': {
            content: '""',
          },
          'code::after': {
            content: '""',
          },
        },
      },
    },
  },
  plugins: [typography],
};