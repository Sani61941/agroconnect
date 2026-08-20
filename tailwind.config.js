/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"DM Serif Display"', 'serif'],
      },
      colors: {
        forest: {
          deep: '#173F2A',
          DEFAULT: '#245C3A',
          leaf: '#3F7D45',
          fresh: '#68A357',
          moss: '#718355',
          sage: '#9CAF88',
          palesage: '#DCE6D2',
        },
        cream: {
          ivory: '#F7F3E8',
          soft: '#FFF9E9',
          warm: '#F3EBD7',
          butter: '#F8E9B0',
        },
        earth: {
          mustard: '#C49A3A',
          terracotta: '#B96A4A',
          brown: '#795548',
        },
        sky: {
          DEFAULT: '#4F86A6',
          soft: '#DCECF2',
        },
        ai: {
          indigo: '#59658A',
          soft: '#E8EAF2',
        },
        status: {
          success: '#245C3A',
          warning: '#9A741F',
          error: '#9B4638',
          info: '#3E6F89',
        },
        text: {
          primary: '#1E2B22',
          secondary: '#536157',
          muted: '#727C72',
          onDark: '#FFF9E9',
        },
        border: {
          DEFAULT: '#D8DFD1',
          strong: '#B8C5AF',
        },
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        soft: '0 2px 8px rgba(23, 63, 42, 0.06)',
        card: '0 4px 16px rgba(23, 63, 42, 0.08)',
        raised: '0 8px 24px rgba(23, 63, 42, 0.12)',
      },
      backgroundImage: {
        'leaf-vein': "radial-gradient(circle at 1px 1px, rgba(23,63,42,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
}
