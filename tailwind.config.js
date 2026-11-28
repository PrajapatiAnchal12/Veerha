import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFFDFB',
        'paper-card': '#FFFFFF',
        'paper-muted': '#F6F3FF',
        obsidian: '#211A31',
        'obsidian-elevated': '#2B2242',
        'obsidian-border': '#3D3259',
        ink: '#211A31',
        'ink-muted': '#746D7E',
        'ink-on-dark': '#FFFDFB',
        'ink-on-dark-muted': '#D7D0E8',
        'forest-brand': '#32136F',
        'copper-accent': '#4B2A92',
        'sage-soft': '#EEEAFF',
        vermilion: '#32136F',
        'mint-live': '#10B981',
        rule: '#EEEAFF',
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
