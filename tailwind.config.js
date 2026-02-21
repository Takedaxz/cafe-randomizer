/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#FAF7F5', // Oatmeal / Cream
          100: '#F1E8E2', // Latte
          200: '#DBCAC0', // Cappuccino
          300: '#BAA396', // Milk Coffee
          400: '#8B6D5C', // Roasted Bean
          500: '#6F4E37', // Coffee brown (Primary)
          600: '#5D4037', // Deep Roasted
          900: '#3E2723', // Dark Espresso
        },
        neutral: {
          50: '#fafafa', // Off-white
          100: '#f5f5f5', // Light gray
          200: '#e5e5e5', // Border gray
          500: '#737373', // Medium gray
          700: '#404040', // Dark gray
          900: '#171717', // Near black
        },
        success: {
          500: '#10b981', // Green for success
        },
        warning: {
          500: '#f59e0b', // Yellow for warnings
        },
        error: {
          500: '#ef4444', // Red for errors
        },
        info: {
          500: '#3b82f6', // Blue for info
        },
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          tertiary: 'var(--bg-tertiary)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        border: 'var(--border-color)',
        card: 'var(--card-bg)',
        modal: 'var(--modal-bg)',
        input: 'var(--input-bg)',
      },
      boxShadow: {
        'soft-sm': '0 2px 4px rgba(0,0,0,0.02), 0 1px 2px rgba(0,0,0,0.04)',
        'soft-md': '0 4px 12px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.04)',
        'soft-lg': '0 8px 24px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)',
        'soft-xl': '0 12px 32px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)',
        'glow': '0 0 20px rgba(111, 78, 55, 0.4), 0 0 40px rgba(111, 78, 55, 0.2)',
        'glow-sm': '0 0 10px rgba(111, 78, 55, 0.3)',
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
        'xl': 'var(--radius-xl)',
      },
      spacing: {
        '1': 'var(--space-1)',
        '2': 'var(--space-2)',
        '3': 'var(--space-3)',
        '4': 'var(--space-4)',
        '6': 'var(--space-6)',
        '8': 'var(--space-8)',
        '12': 'var(--space-12)',
        '16': 'var(--space-16)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      animation: {
        'slideIn': 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slideInUp': 'slideInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
        'fadeIn': 'fadeIn 0.2s ease',
        'pulseGlow': 'pulseGlow 2s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(111, 78, 55, 0.4), 0 0 40px rgba(111, 78, 55, 0.2)' },
          '50%': { boxShadow: '0 0 30px rgba(111, 78, 55, 0.6), 0 0 60px rgba(111, 78, 55, 0.3)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh-light': 'linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%)',
        'gradient-mesh-warm': 'linear-gradient(to top right, #fffcf7 0%, #ffedd5 100%)',
        'gradient-mesh-dark': 'linear-gradient(to bottom right, #171717 0%, #262626 50%, #404040 100%)',
      }
    },
  },
  plugins: [],
}
