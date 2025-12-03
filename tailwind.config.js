module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      keyframes: {
        clickFlash: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      },
      animation: {
        click: 'clickFlash 0.3s ease-in-out',
      }
    },
  },
  plugins: [],
}
