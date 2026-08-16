/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bio: {
          dark: "#050811",
          card: "rgba(13, 20, 36, 0.7)",
          border: "rgba(0, 242, 254, 0.15)",
          cyan: "#00F2FE",
          teal: "#4FACFE",
          emerald: "#10B981",
          violet: "#7C3AED",
          purple: "#A855F7",
          amber: "#F59E0B",
          pink: "#EC4899",
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['Outfit', 'Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(0,242,254,0.3))' },
          '100%': { opacity: '1', filter: 'drop-shadow(0 0 35px rgba(0,242,254,0.8))' },
        }
      },
      backgroundImage: {
        'biotech-gradient': 'linear-gradient(135deg, #050811 0%, #0A1128 50%, #050811 100%)',
        'glow-cyan': 'radial-gradient(circle at center, rgba(0, 242, 254, 0.15) 0%, transparent 70%)',
        'glow-violet': 'radial-gradient(circle at center, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
        'glow-emerald': 'radial-gradient(circle at center, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
      }
    },
  },
  plugins: [],
}
