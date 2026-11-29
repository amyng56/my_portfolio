/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"Syne"', 'system-ui', 'sans-serif'],
        mono:  ['"DM Mono"', 'monospace'],
      },
      colors: {
        cream:  { DEFAULT: '#f7f3ec', 2: '#efe9df', 3: '#e6ddd0' },
        ink:    { DEFAULT: '#1e1c18', 2: '#4a4640', 3: '#948e86' },
        sage:   { DEFAULT: '#5c7a5a', 2: '#4a6548', 3: '#3a5038', light: '#e8f0e7' },
        olive:  { DEFAULT: '#7a8c4e' },
        /* dark-mode overrides via CSS vars — see index.css */
      },
      keyframes: {
        fadeUp:    { from: { opacity: '0', transform: 'translateY(28px)' }, to: { opacity: '1', transform: 'none' } },
        marquee:   { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        scrollLine:{ '0%,100%': { width: '50px' }, '50%': { width: '80px' } },
        blink:     { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        pulse:     { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '.5', transform: 'scale(.8)' } },
        logoPulse: {
          '0%,100%': { textShadow: 'none', color: 'var(--ink)' },
          '50%': { textShadow: '0 0 16px rgba(92,122,90,0.6),0 0 40px rgba(92,122,90,0.25)', color: 'var(--sage)' },
        },
        glitchBase: {
          '0%,100%': { transform: 'none', filter: 'none' },
          '15%':  { transform: 'translateX(-4px) skewX(-2deg)', filter: 'hue-rotate(90deg) brightness(1.3)' },
          '30%':  { transform: 'translateX(4px) skewX(2deg)',  filter: 'hue-rotate(-90deg) saturate(2)' },
          '45%':  { transform: 'translateX(-3px)',             filter: 'brightness(1.6) contrast(1.2)' },
          '60%':  { transform: 'translateX(3px) skewX(-2deg)', filter: 'hue-rotate(45deg)' },
          '75%':  { transform: 'translateX(-5px)',             filter: 'hue-rotate(180deg) brightness(1.2)' },
          '90%':  { transform: 'translateX(5px) skewX(1deg)', filter: 'saturate(3) brightness(1.1)' },
        },
      },
      animation: {
        fadeUp:     'fadeUp 0.8s ease forwards',
        marquee:    'marquee 30s linear infinite',
        scrollLine: 'scrollLine 2.5s ease-in-out infinite',
        blink:      'blink 1s step-end infinite',
        pulse:      'pulse 2.2s ease-in-out infinite',
        logoPulse:  'logoPulse 2.5s ease-in-out',
        glitchBase: 'glitchBase 0.55s steps(1)',
      },
    },
  },
  plugins: [],
}
