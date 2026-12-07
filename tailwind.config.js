/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: {
            DEFAULT: '#7b2cbf',
            50: '#fbf7ff',
            100: '#f5ebff',
            200: '#ead4ff',
            300: '#d7abff',
            400: '#bd74ff',
            500: '#9d4edd',
            600: '#7b2cbf',
            700: '#641b9e',
            800: '#521782',
            900: '#3c096c',
            950: '#240046',
          },
          slate: {
            DEFAULT: '#7e8a8c',
            50: '#f6f7f7',
            100: '#e9ecec',
            200: '#d5dadb',
            300: '#b7c1c2',
            400: '#9aa6a8',
            500: '#7e8a8c',
            600: '#657072',
            700: '#535c5d',
            800: '#464d4e',
            900: '#3d4344',
          },
          sage: {
            DEFAULT: '#b5b995',
            50: '#f9faf5',
            100: '#f1f3e7',
            200: '#e3e7cd',
            300: '#d1d8ad',
            400: '#b5b995',
            500: '#9ca274',
            600: '#7c8257',
            700: '#5f6443',
            800: '#4d5138',
            900: '#414431',
          },
          sand: {
            DEFAULT: '#a79680',
            50: '#faf8f5',
            100: '#f3efe8',
            200: '#e7dfd3',
            300: '#d6c7b3',
            400: '#c0ac91',
            500: '#a79680',
            600: '#8e7a65',
            700: '#71604f',
            800: '#5d5043',
            900: '#4e4339',
          },
          surface: '#faf9f6',
          card: '#ffffff',
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        'cinzel-decorative': ['"Cinzel Decorative"', 'cursive', 'serif'],
        serif: ['Lora', '"Minion Pro"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 28s linear infinite',
        'marquee-reverse': 'marquee-reverse 28s linear infinite',
        'float-slow': 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2.5s ease-in-out infinite',
        'tail-wag': 'wag 1.5s ease-in-out infinite origin-bottom-left',
        'ear-twitch': 'twitch 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.88', transform: 'scale(1.03)' },
        },
        wag: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(15deg)' },
          '75%': { transform: 'rotate(-15deg)' },
        },
        twitch: {
          '0%, 90%, 100%': { transform: 'rotate(0deg)' },
          '92%': { transform: 'rotate(-6deg)' },
          '96%': { transform: 'rotate(6deg)' },
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(123, 44, 191, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'elevated': '0 12px 32px -4px rgba(123, 44, 191, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 25px rgba(123, 44, 191, 0.25)',
      }
    },
  },
  plugins: [],
}

