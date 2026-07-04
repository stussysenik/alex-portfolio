# Tasks: launch-production-site

## 1. Local Presentation round-trip (blocker for everything else)

- [ ] 1.1 Owner: log into studio at http://localhost:3333 (Google), open Presentation
- [ ] 1.2 Owner protocol: edit a work's `name` → draft appears in preview pane WITHOUT
      publishing; click text in preview → correct field focuses (click-to-edit);
      drag-reorder works → preview order follows; publish → change visible on
      http://localhost:3000 after refresh
- [ ] 1.3 Verify server log stays clean during 1.2 (`site.log`: no errors, visual
      editing enabled) and published change is served by public CDN query
- [ ] 1.4 If any scenario fails: fix, re-run 1.2 (red → green) before proceeding

## 2. Commit

- [x] 2.1 Review working tree (`git status`, no secrets: `.env.local` files ignored,
      `studio/import/seed.ndjson` decision — commit the generator, ignore the artifact)
- [x] 2.2 Single commit to `main` of the integrated feature + this openspec change
      (`01aef32`, tag `v1.0.0`; local only — push held until Vercel env is set, D3)

## 3. Vercel deployment (.vercel.app first — D4)

- [ ] 3.1 Set all 7 env vars (D3 table) on Vercel for Production; `SANITY_STUDIO_PREVIEW_URL`
      temporarily = the .vercel.app URL
- [ ] 3.2 Deploy to production (`git push` → Vercel build, or `vercel --prod`)
- [ ] 3.3 Smoke: `/` = 200 + works SSR'd from Sanity (not seed), `/upload` = 200 + studio
      assets load, deep-link `/upload/structure` = 200 (SPA rewrite works)
- [ ] 3.4 Add .vercel.app origin to Sanity CORS (allow credentials); owner logs into
      /upload on prod and repeats protocol 1.2 once

## 4. Custom domain — alexwedderburn.com (layout C)

- [ ] 4.1 Add `alexwedderburn.com` (primary) + `www.alexwedderburn.com` (redirect) to the
      Vercel project
- [ ] 4.2 Spaceship API: create `A @ → 76.76.21.21` and `CNAME www → cname.vercel-dns.com`;
      re-list records to confirm both exist
- [ ] 4.3 Wait for DNS + cert: `https://alexwedderburn.com` = 200 with valid cert;
      `https://www.alexwedderburn.com` 308-redirects to apex
- [ ] 4.4 Flip `SANITY_STUDIO_PREVIEW_URL` → `https://alexwedderburn.com`, redeploy
      (bakes into studio build); add `https://alexwedderburn.com` to Sanity CORS
      (allow credentials); remove none — localhost + .vercel.app stay for dev/debug
- [ ] 4.5 Owner: full Presentation round-trip on https://alexwedderburn.com/upload

## 5. Cost guardrails

- [ ] 5.1 Verify org billing has NO payment method; record trial end date (~2026-08-03)
      in the project memory as a non-event checkpoint
- [ ] 5.2 Assert only free-tier features are load-bearing: Presentation, orderable
      drag-reorder, Viewer token, public dataset (all confirmed free-tier)
- [ ] 5.3 Owner: invite artist as Administrator (their Google email) when ready —
      unblocks handoff, not launch

## Dependencies

1 → 2 → 3 → 4; 5.1–5.2 any time after 3; 5.3 independent.
