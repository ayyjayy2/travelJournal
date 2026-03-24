/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary accent — warm rust/terracotta
        brand: {
          50:  '#fdf4ef',
          100: '#fae5d8',
          200: '#f5c8af',
          300: '#eda280',
          400: '#e2744e',
          500: '#d45530',
          600: '#b8401f',
          700: '#98321a',
          800: '#7c2a18',
          900: '#662516',
          950: '#380c07',
        },
        // Warm amber/gold accent
        earth: {
          50:  '#fdf8ef',
          100: '#faefd8',
          200: '#f4dcac',
          300: '#ecc476',
          400: '#e3a440',
          500: '#db8b22',
          600: '#c47018',
          700: '#a35416',
          800: '#834319',
          900: '#6b3818',
          950: '#3a1c09',
        },
        // Kraft paper tones
        paper: {
          50:  '#fefcf7',
          100: '#fdf8f0',
          200: '#f8ecda',
          300: '#f0d9b8',
          400: '#e4c48a',
          500: '#d4a862',
          600: '#b88a42',
          700: '#9a6e30',
          800: '#7c5525',
          900: '#5c3d17',
        },
        // Ink/leather tones (sidebar, dark elements)
        ink: {
          50:  '#f5ede3',
          100: '#e8d5bf',
          200: '#d0ae8a',
          300: '#b48856',
          400: '#9a6e38',
          500: '#7c5528',
          600: '#634220',
          700: '#4a3018',
          800: '#321f10',
          900: '#1e1208',
        },
      },
      fontFamily: {
        sans:  ['Lato', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
        hand:  ['Caveat', 'cursive'],
      },
      backgroundImage: {
        'paper-lines': "repeating-linear-gradient(0deg, transparent 0px, transparent 27px, rgba(160,120,60,0.10) 28px)",
      },
      boxShadow: {
        'paper':   '2px 3px 0 rgba(90,55,20,0.10), 0 1px 4px rgba(90,55,20,0.08)',
        'paper-lg':'3px 5px 0 rgba(90,55,20,0.12), 0 2px 8px rgba(90,55,20,0.10)',
        'tape':    '1px 1px 3px rgba(90,55,20,0.20)',
      },
    },
  },
  plugins: [],
}
