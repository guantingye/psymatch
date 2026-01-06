/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8E7AB5',
          light: '#CBBBDC',
          lighter: '#E8E0F0',
          dark: '#6B5A8E'
        },
        surface: {
          DEFAULT: '#F6F3F8',
          white: '#FFFFFF',
          gray: '#F9FAFB'
        },
        textMain: '#2B2B2B',
        primaryLight: '#CBBBDC'
      },
      boxShadow: {
        card: '0 6px 24px rgba(0,0,0,0.06)',
        focus: '0 0 0 3px rgba(142, 122, 181, 0.3)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    }
  },
  plugins: []
};