/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#050508',
          900: '#0a0a12',
          800: '#10101e',
          700: '#16162a',
          600: '#1e1e38',
        },
        electric: {
          400: '#4DF0C5',
          500: '#00D9A3',
          600: '#00B888',
        },
        crimson: {
          400: '#FF6B6B',
          500: '#FF4444',
          600: '#E63333',
        },
        amber: {
          400: '#FFB547',
          500: '#FF9800',
        },
        frost: {
          100: '#E8F4FF',
          200: '#C8E6FF',
          300: '#94CAFF',
          400: '#60ABFF',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'scan': 'scan 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          from: { boxShadow: '0 0 10px #4DF0C520, 0 0 20px #4DF0C510' },
          to: { boxShadow: '0 0 20px #4DF0C540, 0 0 40px #4DF0C520' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(77,240,197,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(77,240,197,0.03) 1px, transparent 1px)',
        'radial-glow': 'radial-gradient(ellipse at center, rgba(77,240,197,0.08) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      }
    },
  },
  plugins: [],
}
