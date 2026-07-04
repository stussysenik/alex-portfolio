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

No env needed — it serves `app/lib/seed.ts` (the real works + contact), which is
also the source for the initial Sanity import.

## Architecture

| Concern | Where |
| --- | --- |
| Liquid-chrome wordmark (GLSL, "alex" as alpha mask) | `app/components/HeroShader.vue` |
| Edge nav (rotated, active-synced, click-to-scroll) | `app/components/SideNav.vue` |
| Full-viewport work entry + YouTube facade | `app/components/WorkSection.vue`, `YouTubeFacade.vue` |
| Smooth scroll + mandatory section snap | `app/plugins/lenis.client.ts`, `app/composables/useScroll.ts` |
| Headless data (Sanity → seed fallback) | `app/composables/useWorks.ts`, `app/lib/seed.ts` |
| Self-serve CMS (Studio + Presentation) | `studio/` → served at `/upload` |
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

## Self-serve CMS (Sanity Studio at `/upload`)

The artist manages content at **`/upload`** — a static Sanity Studio v6 served from
the same deployment. It opens on the **Presentation** tool: content forms on the
left, the live site on the right, with click-to-edit overlays and drag-to-reorder;
nothing is public until **Publish**. The front end reads through `@nuxtjs/sanity`
(`useSanityQuery`), which carries the stega + live-preview that powers the overlays.

```bash
# Studio (local dev)
cd studio && pnpm install
SANITY_STUDIO_PROJECT_ID=<id> pnpm dev     # studio at http://localhost:3333/upload

# Point the site at the same project
cp .env.example .env    # NUXT_PUBLIC_SANITY_PROJECT_ID=<id>
```

**Seed the dataset** (from `app/lib/seed.ts`, the single source of truth):

```bash
cd studio && pnpm seed:ndjson && pnpm import
```

Schemas: `studio/schemaTypes/` — `work` (drag-reorder via `orderRank`; `name`,
`artist`, **`youtubeId`** which accepts a pasted link, `poster`, `alt`),
`siteSettings` (nav, contact), and a pinned `guide` (in-studio how-to). GROQ lives
in `app/composables/useWorks.ts`; an empty/absent studio falls back to the seed.

### Deploy (Vercel, one deployment)

`vercel-build` (see `package.json` + `vercel.json`) builds the studio, folds it
into the Nuxt `public/` dir (`scripts/integrate-studio.mjs`) — assets at `/static/*`,
entry at `/upload` — then runs `nuxt build`. A rewrite sends `/upload/*` to the
studio SPA.

Set all seven env vars (`.env.example` is the source of truth) on the Vercel project
before the first build — the `SANITY_STUDIO_*` values are **baked into the static
studio at build time**, so changing `SANITY_STUDIO_PREVIEW_URL` needs a redeploy:

| Var | Consumer | Value |
| --- | --- | --- |
| `NUXT_PUBLIC_SANITY_PROJECT_ID` | site (runtime) | project id |
| `NUXT_PUBLIC_SANITY_DATASET` | site (runtime) | `production` |
| `NUXT_PUBLIC_SANITY_STUDIO_URL` | site (runtime) | `/upload` |
| `SANITY_VIEWER_TOKEN` | site (server-only) | secret, read-only Viewer role |
| `SANITY_STUDIO_PROJECT_ID` | studio (build-time) | project id |
| `SANITY_STUDIO_DATASET` | studio (build-time) | `production` |
| `SANITY_STUDIO_PREVIEW_URL` | studio (build-time) | the live site origin |
