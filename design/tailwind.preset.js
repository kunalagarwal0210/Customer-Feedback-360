/**
 * OPTIONAL Tailwind preset mirroring this design system's tokens.
 *
 * NOTE on the source project: it uses **Tailwind v4**, which is configured in
 * CSS (an `@theme { ... }` block in the global stylesheet), NOT in a JS config
 * file. The source has no `tailwind.config.js` / `tailwind.config.ts` at all.
 *
 * You only need this file if your NEW project uses the classic JS-config flow
 * (Tailwind v3, or v4 with `@config`). If your new project is also Tailwind v4
 * CSS-first, prefer copying `tokens.css` and adding an `@theme` block instead
 * (see the snippet at the bottom of this file).
 *
 * Colors here reference the CSS custom properties from `tokens.css`, so light/
 * dark switching is handled entirely by that file. Import tokens.css once, then
 * add this preset to your tailwind config `presets: [require('./tailwind.preset.js')]`.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Manrope',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },

      // IMPORTANT: the source overrides the `lg` breakpoint to 56rem
      // (Tailwind's default is 64rem). All layouts assume this.
      screens: {
        lg: '56rem',
      },

      colors: {
        bg: 'var(--bg)',
        surface: {
          DEFAULT: 'var(--surface)',
          2: 'var(--surface-2)',
          3: 'var(--surface-3)',
          4: 'var(--surface-4)',
          5: 'var(--surface-5)',
          6: 'var(--surface-6)',
          7: 'var(--surface-7)',
          8: 'var(--surface-8)',
          9: 'var(--surface-9)',
          hover: 'var(--surface-hover)',
        },
        border: {
          DEFAULT: 'var(--border)',
          soft: 'var(--border-soft)',
          2: 'var(--border-2)',
          3: 'var(--border-3)',
          strong: 'var(--border-strong)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          2: 'var(--accent-2)',
          hover: 'var(--accent-hover)',
          outline: 'var(--accent-outline)',
          deep: 'var(--accent-deep)',
          deeper: 'var(--accent-deeper)',
          border: 'var(--accent-border)',
          disabled: 'var(--accent-disabled)',
        },
        'on-accent': 'var(--on-accent)',
        ink: {
          DEFAULT: 'var(--ink)',
          2: 'var(--ink-2)',
          3: 'var(--ink-3)',
          4: 'var(--ink-4)',
          soft: 'var(--ink-soft)',
          muted: 'var(--ink-muted)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          strong: 'var(--muted-strong)',
          2: 'var(--muted-2)',
          3: 'var(--muted-3)',
          4: 'var(--muted-4)',
          5: 'var(--muted-5)',
          6: 'var(--muted-6)',
          7: 'var(--muted-7)',
          8: 'var(--muted-8)',
        },
        // Sentiment scale (faces); each also has an -ink and -soft in tokens.css
        s1: 'var(--s1-face)',
        s2: 'var(--s2-face)',
        s3: 'var(--s3-face)',
        s4: 'var(--s4-face)',
        s5: 'var(--s5-face)',
        good: { ink: 'var(--good-ink)', soft: 'var(--good-soft)' },
        warn: { ink: 'var(--warn-ink)', soft: 'var(--warn-soft)' },
        panel: { DEFAULT: 'var(--panel)', ink: 'var(--panel-ink)' },
        // Celestial deep-space sub-theme
        cel: {
          space: 'var(--cel-space)',
          'space-2': 'var(--cel-space-2)',
          star: 'var(--cel-star)',
          glow: 'var(--cel-glow)',
          teal: 'var(--cel-teal)',
        },
      },

      borderRadius: {
        sm: '9px',
        md: '12px',
        lg: '13px',
        xl: '16px',
        '2xl': '26px',
        pill: '999px',
      },

      boxShadow: {
        card: '0 22px 64px -31px var(--card-shadow)',
        seg: '0 1px 4px rgba(98, 59, 212, 0.3)',
      },

      backgroundImage: {
        'page-radial':
          'radial-gradient(ellipse at 50% 46%, var(--surface-7) 0%, var(--bg) 69%)',
        'panel-radial':
          'radial-gradient(ellipse at 18% 8%, var(--panel-veil) 0%, transparent 52%)',
      },

      transitionTimingFunction: {
        'bar-fill': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'cel-pop': 'cubic-bezier(0.2, 0.9, 0.3, 1.2)',
      },

      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pop: {
          '0%,100%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.16) rotate(-5deg)' },
        },
        'route-enter': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pop: 'pop 0.5s ease-in-out',
        'route-enter': 'route-enter 190ms ease-out both',
      },
    },
  },
};

/* ---------------------------------------------------------------------------
   Tailwind v4 (CSS-first) equivalent — put this in your global stylesheet
   instead of using this JS preset:

   @import "tailwindcss";
   @import "./tokens.css";

   @theme {
     --font-sans: var(--font-manrope), "Manrope", ui-sans-serif, system-ui, sans-serif;
     --breakpoint-lg: 56rem;
   }
--------------------------------------------------------------------------- */
