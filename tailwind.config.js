/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F7F4',
        surface: '#FFFFFF',
        ink: '#171717',
        muted: '#5E5E5A',
        subtle: '#8A8A84',
        border: '#E5E5DF',
        accent: {
          DEFAULT: '#4169E1',
          hover: '#3358C7',
          soft: '#EEF2FC',
        },
        violet: {
          soft: '#6D6AE8',
          tint: '#F2F1FD',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(23, 23, 23, 0.04), 0 1px 2px rgba(23, 23, 23, 0.03)',
        card: '0 10px 30px -12px rgba(23, 23, 23, 0.08), 0 2px 6px rgba(23, 23, 23, 0.03)',
        elevated: '0 24px 60px -20px rgba(23, 23, 23, 0.14), 0 4px 14px rgba(23, 23, 23, 0.05)',
        accent: '0 12px 32px -12px rgba(65, 105, 225, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
    },
  },
  plugins: [],
};
