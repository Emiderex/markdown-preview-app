import typography from '@tailwindcss/typography';

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#333',
            a: { color: '#3b82f6', '&:hover': { color: '#2563eb' } },
          },
        },
      },
    },
  },
  plugins: [typography],
};