/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#050816',
          raised: '#0A0F24',
        },
        text: {
          heading: '#F8FAFC',
          body: '#CBD5E1',
          muted: '#94A3B8',
        },
        brand: {
          cyan: '#06B6D4',
          cyanBright: '#22D3EE',
          green: '#22C55E',
          lime: '#A3E635',
          ink: '#031018',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        'cyan-glow': '0 0 24px rgba(6, 182, 212, 0.35)',
        'cyan-glow-lg': '0 0 36px rgba(34, 211, 238, 0.45)',
        'card-hover': '0 16px 40px -12px rgba(6, 182, 212, 0.22)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
