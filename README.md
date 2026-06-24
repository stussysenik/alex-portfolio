# alex — portfolio

A dark, silent-luxury moving-image portfolio. **Nuxt 4 + Vue 3 + TypeScript**,
**UnoCSS** (Wind presets on), **Lenis** smooth + sectioned snap scrolling, and a
**WebGL/GLSL liquid-chrome** hero. Content is headless via **Sanity**, with a
local seed fallback so it runs with zero credentials.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

No env needed — it serves `app/lib/seed.ts` (intentionally long lorem titles to
stress-test spacing/legibility).

## Architecture

| Concern | Where |
| --- | --- |
| Liquid-chrome wordmark (GLSL, "alex" as alpha mask) | `app/components/HeroShader.vue` |
| Edge nav (rotated, active-synced, click-to-scroll) | `app/components/SideNav.vue` |
| Full-viewport work entry + YouTube facade | `app/components/WorkSection.vue`, `YouTubeFacade.vue` |
| Smooth scroll + mandatory section snap | `app/plugins/lenis.client.ts`, `app/composables/useScroll.ts` |
| Headless data (Sanity → seed fallback) | `app/composables/useWorks.ts`, `app/lib/seed.ts` |
| Design tokens (palette, easing) | `app/assets/css/main.css`, `uno.config.ts` |

### Scroll model
Every section is `min-h-[100svh]` with `data-snap`. Lenis drives the weighted
scroll; `lenis/snap` makes snapping **mandatory** so you can never rest between
two sections. The nav mirrors the viewport through an `IntersectionObserver`
scroll-spy keyed on `data-nav`, and clicks call `lenis.scrollTo` — so "Work" both
*highlights* and *navigates to* the work section.

### Hero shader
A fullscreen WebGL2 quad runs domain-warped fbm → a metallic, faintly iridescent
surface, sampled through the `alex.png` alpha mask so chrome shows only through
the strokes. Mouse drifts the reflection. Reduced-motion / no-WebGL → static mark.

## Headless backend (Sanity)

The front end is already wired; connecting a studio is config-only.

```bash
cd studio && npm install
# set projectId in studio/sanity.config.ts (from sanity.io/manage)
npm run dev       # studio at http://localhost:3333
```

Then point Nuxt at it:

```bash
cp .env.example .env
# NUXT_PUBLIC_SANITY_PROJECT_ID=<your id>
```

Schemas: `studio/schemaTypes/` — `work` (order, index, name, artist, **youtubeId**,
poster, alt) and `siteSettings` (nav, contact). The GROQ queries live in
`app/composables/useWorks.ts`; an empty dataset still falls back to the seed.
