/**
 * PALOMA DESIGN SYSTEM — Theme Tokens
 * ============================================================================
 * Auto-generated from design-system.css. Source of truth: Figma file.
 *
 * Usage:
 *   import { theme } from './theme';
 *   theme.colors.brand.blue        // '#354E79'
 *   theme.typography.fontSize.h1   // '2.5rem'
 *   theme.spacing[4]               // '1rem'
 * ============================================================================
 */

export const theme = {
  colors: {
    brand: {
      blue: '#354E79',
      blueDark: '#173461',
      navyLight: '#5778B1',
      coral: '#FB897B',
      coralLight: '#FCE3D9',
      coralPale: '#FFF7F4',
      lightBlue: '#DCE5F8',
      lavender: '#F0EEF9',
    },

    neutral: {
      white: '#ffffff',
      slate50: '#f8fafc',
      slate100: '#f1f5f9',
      slate200: '#e2e8f0',
      slate300: '#cbd5e1',
      slate400: '#94a3b8',
      slate500: '#64748b',
      slate600: '#475569',
      slate700: '#334155',
    },

    semantic: {
      success: '#14b8a6',
      successLight: '#ccfbf1',
      successRing: '#99f6e4',
      warning: '#f59e0b',
      warningLight: '#fef3c7',
      error: '#ef4444',
      errorDark: '#dc2626',
      errorLight: '#fef2f2',
      errorRing: '#fecaca',
      errorBorder: '#fca5a5',
      info: '#3b82f6',
    },

    bg: {
      page: '#ffffff',
      surface: '#ffffff',
      muted: '#f8fafc',
      accentSoft: '#FFF7F4',
      accentBlue: '#DCE5F8',
    },

    fg: {
      primary: '#354E79',
      secondary: 'rgba(53, 78, 121, 0.60)',
      tertiary: 'rgba(53, 78, 121, 0.50)',
      muted: 'rgba(53, 78, 121, 0.70)',
      inverted: '#ffffff',
    },

    gradient: {
      low: 'linear-gradient(to right, #DCE5F8, #c5d9f7)',
      moderate: 'linear-gradient(to right, #e8d5e3, #f0d8d8)',
      higher: 'linear-gradient(to right, #fde68a, #fef3c7)',
      spectrum:
        'linear-gradient(to right, #DCE5F8 0%, #c5d9f7 25%, #e8d5e3 50%, #f0d8d8 75%, #FFF7F4 100%)',
    },
  },

  typography: {
    fontFamily: {
      heading: "'Playfair Display', Georgia, 'Times New Roman', serif",
      body: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    },

    fontSize: {
      xs: '0.75rem',       // 12px
      sm: '0.875rem',      // 14px
      base: '1rem',        // 16px
      lg: '1.125rem',      // 18px
      xl: '1.25rem',       // 20px
      '2xl': '1.5rem',     // 24px
      '3xl': '1.75rem',    // 28px
      '4xl': '2.5rem',     // 40px
      '5xl': '3.75rem',    // 60px
      // Semantic aliases
      caption: '0.75rem',  // 12px
      bodySm: '0.875rem',  // 14px
      body: '1rem',        // 16px
      h4: '1.125rem',      // 18px
      h3: '1.25rem',       // 20px
      h2: '1.75rem',       // 28px
      h1: '2.5rem',        // 40px
      display: '3.75rem',  // 60px
    },

    fontWeight: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },

    lineHeight: {
      none: 1,
      tight: 1.2,
      snug: 1.3,
      normal: 1.4,
      relaxed: 1.5,
      loose: 1.6,
    },

    letterSpacing: {
      tight: '-0.01em',
      normal: '0',
      wide: '0.025em',
    },

    /** Maps each heading level to its font + weight per Figma spec */
    headings: {
      display: { fontFamily: 'heading', fontWeight: 700, fontSize: '3.75rem', lineHeight: 1.2 },
      h1:      { fontFamily: 'heading', fontWeight: 700, fontSize: '2.5rem',  lineHeight: 1.2 },
      h2:      { fontFamily: 'body',    fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.3 },
      h3:      { fontFamily: 'body',    fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
      h4:      { fontFamily: 'body',    fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.5 },
    },
  },

  spacing: {
    0: '0',
    0.5: '0.125rem',   // 2px
    1: '0.25rem',       // 4px
    1.5: '0.375rem',    // 6px
    2: '0.5rem',        // 8px
    2.5: '0.625rem',    // 10px
    3: '0.75rem',       // 12px
    4: '1rem',          // 16px
    5: '1.25rem',       // 20px
    6: '1.5rem',        // 24px
    8: '2rem',          // 32px
    10: '2.5rem',       // 40px
    12: '3rem',         // 48px
    16: '4rem',         // 64px
    20: '5rem',         // 80px
    24: '6rem',         // 96px
  } as Record<number, string>,

  borderRadius: {
    sm: '0.25rem',      // 4px
    md: '0.375rem',     // 6px
    lg: '0.5rem',       // 8px
    xl: '1.25rem',      // 20px
    '2xl': '1.5rem',    // 24px
    pill: '300px',
    full: '9999px',
    // Semantic aliases
    badge: '0.25rem',
    input: '0.5rem',
    block: '1.25rem',
    card: '1.5rem',
    button: '300px',
  },

  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    // Semantic aliases
    card: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    dropdown: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    modal: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  },

  transitions: {
    fast: '150ms ease',
    base: '200ms ease',
    slow: '300ms ease',
    progress: '500ms ease-out',
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },

  containers: {
    sm: '36rem',        // 576px
    md: '42rem',        // 672px
    lg: '56rem',        // 896px
    xl: '64rem',        // 1024px
    '2xl': '80rem',     // 1280px
  },

  zIndex: {
    base: 0,
    dropdown: 10,
    sticky: 20,
    header: 30,
    overlay: 40,
    modal: 50,
    toast: 60,
  },
} as const;

/** Convenience type for the full theme object */
export type PalomaTheme = typeof theme;

/** Flat color map for quick access (e.g., in styled-components or CSS-in-JS) */
export const colors = {
  ...theme.colors.brand,
  ...theme.colors.neutral,
  ...theme.colors.semantic,
} as const;
