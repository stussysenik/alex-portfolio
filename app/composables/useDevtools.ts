/**
 * useDevtools — the brain of the Cmd+K design devtool.
 *
 * A small, data-oriented design-token store. Every control below maps to a
 * CSS custom property that the site already consumes (see assets/css/main.css
 * + the wired components). Editing a slider mutates the reactive store; a watch
 * recompiles a single <style> tag so the page updates live (WYSIWYG). Values
 * are kept per-breakpoint (base / sm / lg) and exported as @media blocks that
 * are a drop-in replacement for the defaults — true "design in the browser".
 *
 * The tool itself never touches these tokens for its own chrome, so styling
 * the site can't restyle the panel.
 */

export interface Control {
  key: string // CSS var name, e.g. '--shell-x'
  label: string
  unit: '' | 'px' | 'em' | 'vh'
  min: number
  max: number
  step: number
}

export interface ControlGroup {
  group: string
  items: Control[]
}

export const BREAKPOINTS = [
  { id: 'base', label: 'Base', min: 0 },
  { id: 'sm', label: 'sm · 640', min: 640 },
  { id: 'lg', label: 'lg · 1024', min: 1024 },
] as const

export type BpId = (typeof BREAKPOINTS)[number]['id']

export const CONTROLS: ControlGroup[] = [
  {
    group: 'Layout & rhythm',
    items: [
      { key: '--shell-x', label: 'Page padding · X', unit: 'px', min: 0, max: 160, step: 1 },
      { key: '--nav-gutter', label: 'Nav gutter', unit: 'px', min: 0, max: 220, step: 1 },
      { key: '--nav-w', label: 'Nav rail width', unit: 'px', min: 32, max: 160, step: 1 },
      { key: '--work-pad-y', label: 'Section pad · Y', unit: 'vh', min: 0, max: 30, step: 0.5 },
      { key: '--work-max', label: 'Content max-width', unit: 'px', min: 480, max: 1600, step: 4 },
      { key: '--stack-gap', label: 'Title → media gap', unit: 'px', min: 0, max: 96, step: 1 },
    ],
  },
  {
    group: 'Type · work title',
    items: [
      { key: '--title', label: 'Size', unit: 'px', min: 14, max: 96, step: 1 },
      { key: '--title-leading', label: 'Leading', unit: '', min: 0.8, max: 1.8, step: 0.01 },
      { key: '--title-tracking', label: 'Tracking', unit: 'em', min: -0.06, max: 0.1, step: 0.005 },
    ],
  },
  {
    group: 'Type · labels',
    items: [
      { key: '--artist', label: 'Artist size', unit: 'px', min: 8, max: 28, step: 1 },
      { key: '--artist-tracking', label: 'Artist tracking', unit: 'em', min: 0, max: 0.4, step: 0.005 },
      { key: '--meta', label: 'Meta size', unit: 'px', min: 7, max: 18, step: 0.5 },
      { key: '--meta-tracking', label: 'Meta tracking', unit: 'em', min: 0, max: 0.5, step: 0.005 },
      { key: '--nav-label', label: 'Nav label size', unit: 'px', min: 10, max: 36, step: 0.5 },
      { key: '--contact', label: 'Contact size', unit: 'px', min: 12, max: 40, step: 1 },
    ],
  },
  {
    group: 'Relationships',
    items: [
      { key: '--head-gap', label: 'Index ↔ title', unit: 'px', min: 0, max: 64, step: 1 },
      { key: '--title-artist-gap', label: 'Title ↔ artist', unit: 'px', min: 0, max: 40, step: 1 },
      { key: '--contact-gap', label: 'Contact stack gap', unit: 'px', min: 0, max: 96, step: 1 },
      { key: '--nav-stack', label: 'Nav label gap', unit: 'px', min: 8, max: 120, step: 1 },
      { key: '--nav-tick', label: 'Active tick length', unit: 'px', min: 8, max: 96, step: 1 },
      { key: '--nav-tick-idle', label: 'Idle tick length', unit: 'px', min: 2, max: 48, step: 1 },
    ],
  },
]

export const ALL_CONTROLS: Control[] = CONTROLS.flatMap((g) => g.items)

// Per-breakpoint defaults. Only the keys that differ from the inherited
// (smaller) breakpoint are listed for sm/lg — mirrors the @media cascade.
const BASE: Record<string, number> = {
  '--shell-x': 24,
  '--nav-gutter': 56,
  '--nav-w': 56,
  '--nav-label': 22.4,
  '--work-pad-y': 14,
  '--work-max': 1024,
  '--stack-gap': 24,
  '--title': 24,
  '--title-leading': 1.05,
  '--title-tracking': -0.025,
  '--artist': 12,
  '--artist-tracking': 0.18,
  '--meta': 10.56,
  '--meta-tracking': 0.32,
  '--contact': 18,
  // Relationships (element ↔ element)
  '--head-gap': 12,
  '--title-artist-gap': 4,
  '--contact-gap': 32,
  '--nav-stack': 48,
  '--nav-tick': 48,
  '--nav-tick-idle': 16,
}
const SM_OVERRIDES: Record<string, number> = {
  '--shell-x': 48,
  '--nav-gutter': 80,
  '--nav-w': 80,
  '--stack-gap': 32,
  '--title': 30,
  '--artist': 14,
  '--contact': 20,
}
const LG_OVERRIDES: Record<string, number> = {
  '--shell-x': 80,
  '--nav-gutter': 112,
  '--title': 36,
}

/** Each breakpoint stores a COMPLETE, independent set (cascade pre-resolved). */
function defaultTokens(): Record<BpId, Record<string, number>> {
  const base = { ...BASE }
  const sm = { ...base, ...SM_OVERRIDES }
  const lg = { ...sm, ...LG_OVERRIDES }
  return { base, sm, lg }
}

// ── Fonts (Google) — audition display + mono live ───────────────────────────
export const SANS_FONTS = [
  'Schibsted Grotesk',
  'Inter',
  'Space Grotesk',
  'Manrope',
  'Sora',
  'DM Sans',
  'Outfit',
  'Plus Jakarta Sans',
  'Instrument Sans',
  'Hanken Grotesk',
  'Figtree',
  'Archivo',
  'Libre Franklin',
]
export const MONO_FONTS = [
  'JetBrains Mono',
  'Space Mono',
  'IBM Plex Mono',
  'Fira Code',
  'Spline Sans Mono',
  'DM Mono',
  'Roboto Mono',
  'Martian Mono',
]

const STORAGE_KEY = 'alex-devtools-v1'
const STYLE_ID = 'alex-devtools-live'
const FONT_LINK_ID = 'alex-devtools-fonts'

interface DevState {
  open: boolean
  editBp: BpId
  activeBp: BpId // tracks real viewport
  tokens: Record<BpId, Record<string, number>>
  fontSans: string
  fontMono: string
  fontNav: string
  overlays: {
    columns: boolean
    cols: number
    gutter: number
    baseline: boolean
    baselineSize: number
    outline: boolean
  }
}

function freshState(): DevState {
  return {
    open: false,
    editBp: 'base',
    activeBp: 'base',
    tokens: defaultTokens(),
    fontSans: 'Schibsted Grotesk',
    fontMono: 'JetBrains Mono',
    fontNav: 'JetBrains Mono',
    overlays: {
      columns: false,
      cols: 12,
      gutter: 24,
      baseline: false,
      baselineSize: 8,
      outline: false,
    },
  }
}

export function unitFor(key: string): Control['unit'] {
  return ALL_CONTROLS.find((c) => c.key === key)?.unit ?? 'px'
}

function fmt(key: string, n: number): string {
  const u = unitFor(key)
  // Guard against null/NaN (e.g. a cleared input persisted as JSON null) so
  // the live stylesheet never crashes or emits "NaNpx".
  const raw = Number(n)
  const safe = Number.isFinite(raw) ? raw : (BASE[key] ?? 0)
  const v = Number.isInteger(safe) ? String(safe) : String(parseFloat(safe.toFixed(3)))
  return u ? `${v}${u}` : v
}

function blockFor(tokens: Record<string, number>, only?: string[]): string {
  const keys = only ?? Object.keys(tokens)
  return keys.map((k) => `  --${k.replace(/^--/, '')}: ${fmt(k, tokens[k]!)};`).join('\n')
}

/** Build the full stylesheet: base :root + sm/lg @media (diffs only) + fonts. */
export function compileCSS(s: DevState): string {
  const { base, sm, lg } = s.tokens
  const smDiff = Object.keys(sm).filter((k) => sm[k] !== base[k])
  const lgDiff = Object.keys(lg).filter((k) => lg[k] !== sm[k])

  const fonts =
    `  --font-sans: '${s.fontSans}', system-ui, sans-serif;\n` +
    `  --font-mono: '${s.fontMono}', ui-monospace, monospace;\n` +
    `  --font-nav: '${s.fontNav}', ui-monospace, monospace;`

  let css = `:root {\n${blockFor(base)}\n${fonts}\n}`
  if (smDiff.length) css += `\n\n@media (min-width: 640px) {\n  :root {\n  ${blockFor(sm, smDiff)}\n  }\n}`
  if (lgDiff.length) css += `\n\n@media (min-width: 1024px) {\n  :root {\n  ${blockFor(lg, lgDiff)}\n  }\n}`
  return css
}

/** Which control group a token belongs to — for self-documenting export. */
const GROUP_OF: Record<string, string> = Object.fromEntries(
  CONTROLS.flatMap((g) => g.items.map((i) => [i.key, g.group])),
)

/**
 * A self-documenting handoff spec: not just raw numbers, but what each token
 * means, its safe range, the resolved value (with units) per breakpoint, and a
 * drop-in stylesheet. Hand this single file to a dev and they have everything.
 */
export function exportJSON(s: DevState): string {
  const controls = Object.fromEntries(
    ALL_CONTROLS.map((c) => [
      c.key,
      { label: c.label, group: GROUP_OF[c.key], unit: c.unit, min: c.min, max: c.max, step: c.step },
    ]),
  )
  // Formatted-with-units values, per breakpoint — readable at a glance.
  const resolved = Object.fromEntries(
    BREAKPOINTS.map((b) => [
      b.id,
      Object.fromEntries(ALL_CONTROLS.map((c) => [c.key, fmt(c.key, s.tokens[b.id][c.key]!)])),
    ]),
  )
  return JSON.stringify(
    {
      $schema: 'alex-portfolio/design-tokens',
      generator: 'cmd+k design devtool',
      breakpoints: { base: 0, sm: 640, lg: 1024 },
      fonts: { sans: s.fontSans, mono: s.fontMono, nav: s.fontNav },
      controls, // label / group / unit / min / max / step per token
      tokens: s.tokens, // raw numbers, per breakpoint (re-importable)
      resolved, // same values formatted with units, per breakpoint
      css: compileCSS(s), // drop-in stylesheet (base :root + sm/lg @media)
    },
    null,
    2,
  )
}

let injected = false

export function useDevtools() {
  // Singleton across the app — survives component remounts.
  const state = useState<DevState>('alex-devtools', () => freshState())

  /** Restore persisted tweaks (client only). */
  function restore() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const saved = JSON.parse(raw) as Partial<DevState>
      const fresh = freshState()
      // Merge defensively so new controls/keys always have a value, and drop
      // any non-finite (null/NaN) leftovers back to their default.
      const clean = (def: Record<string, number>, got?: Record<string, number>) => {
        const out = { ...def, ...got }
        for (const k of Object.keys(out)) if (!Number.isFinite(out[k])) out[k] = def[k]!
        return out
      }
      state.value = {
        ...fresh,
        ...saved,
        open: false,
        tokens: {
          base: clean(fresh.tokens.base, saved.tokens?.base),
          sm: clean(fresh.tokens.sm, saved.tokens?.sm),
          lg: clean(fresh.tokens.lg, saved.tokens?.lg),
        },
        overlays: { ...fresh.overlays, ...saved.overlays },
      }
    } catch {
      /* ignore corrupt storage */
    }
  }

  function persist() {
    if (import.meta.server) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
    } catch {
      /* quota / private mode — non-fatal */
    }
  }

  /** Inject/refresh the single live <style> tag. */
  function apply() {
    if (import.meta.server) return
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
    if (!el) {
      el = document.createElement('style')
      el.id = STYLE_ID
      document.head.appendChild(el)
    }
    el.textContent = compileCSS(state.value)
  }

  /** Ensure a Google Font stylesheet is present for the chosen families. */
  function loadFonts() {
    if (import.meta.server) return
    const families = [...new Set([state.value.fontSans, state.value.fontMono, state.value.fontNav])]
      .filter(Boolean)
      .map((f) => `family=${f.trim().replace(/\s+/g, '+')}:wght@400;500;600;700`)
      .join('&')
    let link = document.getElementById(FONT_LINK_ID) as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.id = FONT_LINK_ID
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }
    link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`
  }

  function reset() {
    state.value = freshState()
  }

  /** Read the effective value for the currently-edited breakpoint. */
  function val(key: string): number {
    return state.value.tokens[state.value.editBp][key]!
  }
  function setVal(key: string, n: number) {
    // Ignore mid-edit empty inputs (NaN) so invalid values never enter state.
    if (!Number.isFinite(n)) return
    state.value.tokens[state.value.editBp][key] = n
  }

  /** Detect which breakpoint the real viewport is in. */
  function syncActiveBp() {
    if (import.meta.server) return
    const w = window.innerWidth
    state.value.activeBp = w >= 1024 ? 'lg' : w >= 640 ? 'sm' : 'base'
  }

  /** One-time client setup: restore, apply, fonts, listeners. */
  function init() {
    if (import.meta.server || injected) return
    injected = true
    restore()
    persist() // write back the sanitized state so any corrupt storage self-heals
    syncActiveBp()
    apply()
    loadFonts()

    window.addEventListener('resize', syncActiveBp)

    // Persist + re-apply on any change.
    watch(
      state,
      () => {
        apply()
        loadFonts()
        persist()
      },
      { deep: true },
    )
  }

  return { state, init, reset, val, setVal, apply, loadFonts, compile: () => compileCSS(state.value), json: () => exportJSON(state.value) }
}
