import { defineConfig, presetWind3, presetTypography, transformerDirectives, transformerVariantGroup } from 'unocss'

/**
 * UnoCSS — presets ON.
 * presetWind3 gives the Tailwind-compatible utility vocabulary v0 used,
 * driven by the Uno engine. Design tokens come from CSS variables in
 * assets/css/main.css so colours/easing live in one place.
 */
export default defineConfig({
  presets: [presetWind3(), presetTypography()],
  transformers: [transformerDirectives(), transformerVariantGroup()],

  theme: {
    colors: {
      background: 'var(--background)',
      foreground: 'var(--foreground)',
      muted: 'var(--muted)',
      accent: 'var(--accent)',
      leak: 'var(--leak)',
      line: 'var(--border)',
    },
    fontFamily: {
      sans: 'var(--font-sans)',
      mono: 'var(--font-mono)',
    },
    easing: {
      luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
      soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
    },
  },

  // Reusable composite classes — shell rhythm now flows from CSS tokens
  // (see assets/css/main.css) so the Cmd+K devtool can drive it live.
  // `.meta-type` is a real token-driven CSS class, not a shortcut.
  shortcuts: {
    'shell-x': 'px-[var(--shell-x)]',
    'nav-gutter': 'pl-[var(--nav-gutter)]',
  },
})
