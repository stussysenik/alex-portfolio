# alex-portfolio

A dark moving-image portfolio whose own CMS is folded into the same Vercel deployment.

**Reviewed 2026-11-27** · 2026-06-24 → 2026-07-04 · 5 commits

- **What it is** — Nuxt 4 site for a filmmaker: GLSL chrome hero, snapped scroll, and Sanity Studio at `/upload`
- **Focus** — Letting an artist edit the works without a second host or a separate deploy pipeline
- **Learning outcome** — Ship a static Studio and the site it edits as one artifact, with click-to-edit preview
- **Innovation** — `vercel-build` compiles the Studio into Nuxt's `public/` dir before `nuxt build`, so `/upload` needs no separate service
- **Build** — 10 days, 5 commits

## Screenshots / evidence

![Work-section still](public/assets/hallway.jpg)

Source photograph shipped in the work section; no browser capture was taken.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3000
cp .env.example .env
cd studio && pnpm install
SANITY_STUDIO_PROJECT_ID=<id> pnpm dev
cd studio && pnpm seed:ndjson && pnpm import
```

## Details

- Seven env vars; `SANITY_STUDIO_*` values are baked into the static Studio, so a preview URL change needs a redeploy
- An empty or absent dataset falls back to `app/lib/seed.ts`, the single source of truth
- GROQ lives in `useWorks.ts`; work order uses Sanity `orderRank` drag-reorder
