/**
 * PALOMA DESIGN SYSTEM — Tailwind CSS Preset
 * ============================================================================
 * Drop this into any Tailwind project to get the full Paloma design system.
 *
 * Usage in tailwind.config.js:
 *   module.exports = {
 *     presets: [require('./tailwind.preset.js')],
 *     content: ['./src/**/*.{js,ts,jsx,tsx}'],
 *   }
 *
 * Or in Tailwind v4+ (CSS-based config), reference design-system.css tokens.
 * ============================================================================
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {

      /* ----------------------------------------------------------------
         COLORS
         ---------------------------------------------------------------- */
      colors: {
        paloma: {
          blue:          '#354E79',
          'blue-dark':   '#173461',
          'navy-light':  '#5778B1',
          coral:         '#FB897B',
          'coral-btn':   '#FB897B',
          'coral-light': '#FCE3D9',
          'light-blue':  '#DCE5F8',
          'light-pink':  '#FFF7F4',
          'lavender':    '#F0EEF9',
        },
      },

      /* ----------------------------------------------------------------
         FONTS
         ---------------------------------------------------------------- */
      fontFamily: {
        heading: ['var(--font-heading)', 'Playfair Display', 'Georgia', 'serif'],
        body:    ['var(--font-body)', 'Poppins', 'system-ui', 'sans-serif'],
      },

      /* ----------------------------------------------------------------
         FONT SIZE (with default line-height)
         ---------------------------------------------------------------- */
      fontSize: {
        'display':  ['3.75rem', { lineHeight: '1.2', fontWeight: '700' }],     // 60px
        'h1':       ['2.5rem',  { lineHeight: '1.2', fontWeight: '700' }],     // 40px
        'h2':       ['1.75rem', { lineHeight: '1.3', fontWeight: '700' }],     // 28px
        'h3':       ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],     // 20px
        'h4':       ['1.125rem',{ lineHeight: '1.5', fontWeight: '600' }],     // 18px
        'body':     ['1rem',    { lineHeight: '1.6' }],                         // 16px
        'body-sm':  ['0.875rem',{ lineHeight: '1.5' }],                         // 14px
        'caption':  ['0.75rem', { lineHeight: '1.4' }],                         // 12px
      },

      /* ----------------------------------------------------------------
         BORDER RADIUS
         ---------------------------------------------------------------- */
      borderRadius: {
        'card':     '1.5rem',      // 24px — cards
        'block':    '1.25rem',    // 20px — inner content blocks
        'input':    '0.5rem',     // 8px  — form inputs
        'pill':     '300px',      // full pill — buttons
      },

      /* ----------------------------------------------------------------
         BOX SHADOW
         ---------------------------------------------------------------- */
      boxShadow: {
        'card': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      },

      /* ----------------------------------------------------------------
         MAX WIDTH (container sizes)
         ---------------------------------------------------------------- */
      maxWidth: {
        'narrow':   '36rem',      // 576px — forms
        'content':  '56rem',      // 896px — article/report
        'page':     '64rem',      // 1024px — page max
      },

      /* ----------------------------------------------------------------
         KEYFRAMES & ANIMATION
         ---------------------------------------------------------------- */
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in':  'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
      },
    },
  },
}
