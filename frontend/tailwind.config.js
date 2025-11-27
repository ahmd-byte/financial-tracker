import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Rich Premium Palette
        primary: {
          DEFAULT: '#065F46', // Deep Emerald
          light: '#34D399',   // Bright Emerald Highlight
          dark: '#064E3B',    // Darker Emerald
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
        },
        secondary: {
          DEFAULT: '#F59E0B', // Rich Gold
          light: '#FBBF24',   // Bright Gold
          dark: '#B45309',    // Bronze/Dark Gold
          bronze: '#CD7F32',  // Metallic Bronze
          metallic: '#FFD700', // Metallic Gold
        },
        accent: {
          DEFAULT: '#10B981', // Vivid Green Accent
          light: '#6EE7B7',
          dark: '#047857',
        },
        background: {
          DEFAULT: '#0F172A', // Deep Navy
          paper: '#1E293B',   // Lighter Navy for cards
          dark: '#020617',    // Almost Black
          lighter: '#334155', // Lighter variant for subtle contrast
        },
        text: {
          DEFAULT: '#F8FAFC', // Off-white for dark mode
          muted: '#94A3B8',   // Slate for secondary text
          dark: '#0F172A',    // Dark text for light components
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow': '0 0 15px rgba(6, 95, 70, 0.5)',
        'glow-gold': '0 0 15px rgba(245, 158, 11, 0.3)',
        'glow-lg': '0 0 25px rgba(6, 95, 70, 0.6)',
        'premium': '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 30px rgba(245, 158, 11, 0.1)',
        'card-hover': '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(6, 95, 70, 0.3)',
      },
      animation: {
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(6, 95, 70, 0.5)' },
          '50%': { boxShadow: '0 0 25px rgba(6, 95, 70, 0.8)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-premium': 'linear-gradient(135deg, #065F46 0%, #0F172A 50%, #F59E0B 100%)',
        'shimmer-gold': 'linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.3), transparent)',
      },
    },
  },
  plugins: [
    daisyui
  ],
  daisyui: {
    themes: [
      {
        rich: {
          "primary": "#065F46",
          "secondary": "#F59E0B",
          "accent": "#10B981",
          "neutral": "#1E293B",
          "base-100": "#0F172A",
          "info": "#3ABFF8",
          "success": "#36D399",
          "warning": "#FBBD23",
          "error": "#F87272",
        },
      },
    ],
  },
}