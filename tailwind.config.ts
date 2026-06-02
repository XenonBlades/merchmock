import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        crimson: '#ff1e2d',
        metal: '#111217',
        graphite: '#191a20'
      },
      fontFamily: {
        display: ['var(--font-display)', 'Arial Black', 'sans-serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 50px rgba(255, 30, 45, 0.35)',
        card: '0 24px 80px rgba(0, 0, 0, 0.42)'
      },
      backgroundImage: {
        'radial-red': 'radial-gradient(circle at center, rgba(255, 30, 45, 0.28), transparent 52%)',
        'carbon': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0 1px, transparent 1px 8px)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 3s ease-in-out infinite',
        marquee: 'marquee 22s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', filter: 'blur(28px)' },
          '50%': { opacity: '0.95', filter: 'blur(42px)' }
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
