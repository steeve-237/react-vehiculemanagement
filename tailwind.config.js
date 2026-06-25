/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        success: {
          50: '#f0fdf4',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        }
      },
      keyframes: {
        // ============================================
        // ANIMATIONS D'ENTRÉE
        // ============================================
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        rotateIn: {
          '0%': { opacity: '0', transform: 'rotate(-10deg) scale(0.9)' },
          '100%': { opacity: '1', transform: 'rotate(0deg) scale(1)' },
        },
        count: {
          '0%': { opacity: '0', transform: 'scale(0.5)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },

        // ============================================
        // ANIMATIONS DE FOND
        // ============================================
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        floatDelayed: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(-5deg)' },
        },
        pulse: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.05)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%) skewX(-12deg)' },
          '100%': { transform: 'translateX(200%) skewX(-12deg)' },
        },
        shimmerLine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5', filter: 'blur(20px)' },
          '50%': { opacity: '1', filter: 'blur(30px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },

        // ============================================
        // ANIMATIONS DE CHARGEMENT
        // ============================================
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        pulseLoader: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },

        // ============================================
        // ANIMATIONS D'INTERACTION
        // ============================================
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-5px)' },
          '75%': { transform: 'translateX(5px)' },
        },
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },

        // ============================================
        // ANIMATIONS DE NOTIFICATION
        // ============================================
        toastIn: {
          '0%': { opacity: '0', transform: 'translateX(100%) scale(0.8)' },
          '100%': { opacity: '1', transform: 'translateX(0) scale(1)' },
        },
        toastOut: {
          '0%': { opacity: '1', transform: 'translateX(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateX(100%) scale(0.8)' },
        },

        // ============================================
        // ANIMATIONS DE CONFETTI
        // ============================================
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) rotate(720deg)', opacity: '0' },
        },

        // ============================================
        // ANIMATIONS DE PROGRESS
        // ============================================
        progress: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },

        // ============================================
        // ANIMATIONS DE TYPOGRAPHIE
        // ============================================
        typewriter: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        blinkCursor: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: 'currentColor' },
        },
      },
      animation: {
        // Entrée
        fadeIn: 'fadeIn 0.3s ease forwards',
        fadeInUp: 'fadeInUp 0.5s ease forwards',
        fadeInDown: 'fadeInDown 0.5s ease forwards',
        slideIn: 'slideIn 0.4s ease forwards',
        slideInRight: 'slideInRight 0.4s ease forwards',
        slideDown: 'slideDown 0.4s ease forwards',
        slideUp: 'slideUp 0.4s ease forwards',
        scaleIn: 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        rotateIn: 'rotateIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        count: 'count 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',

        // Fond
        float: 'float 6s ease-in-out infinite',
        floatDelayed: 'floatDelayed 7s ease-in-out infinite',
        pulse: 'pulse 3s ease-in-out infinite',
        pulseDot: 'pulseDot 2s ease-in-out infinite',
        pulseDotDelayed: 'pulseDot 2s ease-in-out infinite 0.5s',
        pulseDotMoreDelayed: 'pulseDot 2s ease-in-out infinite 1s',
        shimmer: 'shimmer 3s ease-in-out infinite',
        shimmerLine: 'shimmerLine 3s ease-in-out infinite',
        glow: 'glow 4s ease-in-out infinite',
        breathe: 'breathe 3s ease-in-out infinite',

        // Interaction
        bounce: 'bounce 0.5s ease forwards',
        wiggle: 'wiggle 0.3s ease forwards',
        shake: 'shake 0.3s ease forwards',
        flip: 'flip 0.6s ease forwards',

        // Notification
        toastIn: 'toastIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        toastOut: 'toastOut 0.3s ease forwards',

        // Autres
        confetti: 'confetti 1s ease forwards',
        progress: 'progress 1s ease forwards',
        typewriter: 'typewriter 2s steps(30) forwards',
        blinkCursor: 'blinkCursor 0.8s step-end infinite',
      },
    },
  },
  plugins: [],
}