import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F2',
        'paper-card': '#FFFFFF',
        'paper-muted': '#F3EFE4',
        obsidian: '#0A0A0A',
        'obsidian-elevated': '#141414',
        'obsidian-border': '#2A2A2A',
        ink: '#0A0A0A',
        'ink-muted': '#4B4B48',
        'ink-on-dark': '#FAF8F2',
        'ink-on-dark-muted': '#CFCBC2',
        'forest-brand': '#0A0A0A',
        'copper-accent': '#F4A900',
        'sage-soft': '#F2C879',
        vermilion: '#D99500',
        'mint-live': '#10B981',
        rule: '#E6E2D8',
      },
      fontFamily: {
        sans: ['"Poppins"', 'sans-serif'],
        display: ['"Poppins"', 'sans-serif'],
        serif: ['"Times New Roman"', 'Times', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
        mono: ['"Poppins"', 'sans-serif'],
      },
      fontSize: {
        hero: ['64px', { lineHeight: '66px', letterSpacing: '-2.2px', fontWeight: '600' }],
        'hero-mobile': ['36px', { lineHeight: '40px', letterSpacing: '-1.2px', fontWeight: '600' }],
        h2: ['40px', { lineHeight: '44px', letterSpacing: '-1.2px', fontWeight: '600' }],
        'h2-mobile': ['28px', { lineHeight: '32px', letterSpacing: '-0.8px', fontWeight: '600' }],
        h3: ['22px', { lineHeight: '28px', letterSpacing: '-0.4px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '26px', letterSpacing: '-0.1px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '21px', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '0.1px', fontWeight: '600' }],
        'mono-xs': ['12px', { lineHeight: '16px', letterSpacing: '0px', fontWeight: '500' }],
      },
      borderRadius: {
        none: '0px',
        sm: '4px',
        DEFAULT: '8px',
        lg: '12px',
        full: '9999px',
      },
    },
  },
  plugins: [forms],
};
