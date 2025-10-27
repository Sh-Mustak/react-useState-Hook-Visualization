
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'tech-bg': '#0b1020',
        'tech-accent': '#00f6ff',
        'play-bg': '#f8fafc',
        'play-accent': '#7dd3fc'
      },
      boxShadow: {
        'neon': '0 4px 30px rgba(0,246,255,0.12), 0 0 12px rgba(0,246,255,0.08)'
      }
    },
  },
  plugins: [],
};
