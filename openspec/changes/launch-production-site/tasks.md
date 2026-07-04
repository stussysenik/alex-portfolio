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

- [x] 3.1 All 7 env vars set on Vercel Production. Note: `alex-portfolio.vercel.app`
      belongs to a DIFFERENT (old Vue) project — this project's domain is
      `alex-portfolio-ten-sigma.vercel.app`; preview URL went straight to
      `https://alexwedderburn.com` (4.4 folded in, one redeploy saved)
- [x] 3.2 Deployed via `vercel --prod`. First build failed: `pnpm --dir studio install`
      resolved to the ROOT workspace and never installed studio deps — fixed with
      `studio/pnpm-workspace.yaml` (own workspace root; commit d0cca94)
- [x] 3.3 Smoke green on .vercel.app AND apex: `/` 200 with 7 works SSR'd from Sanity
      (incl. "Boiler Room Set", not in seed), 0 stega chars, `/upload` +
      `/upload/structure` 200, studio assets load
- [x] 3.4 CORS: added `https://alex-portfolio-ten-sigma.vercel.app` +
      `https://alexwedderburn.com` (credentials allowed). REMAINING (owner): log into
      /upload on prod and run protocol 1.2 once

## 4. Custom domain — alexwedderburn.com (layout C)

- [x] 4.1 Both domains added to the Vercel project; www configured as 308 → apex via
      the project-domains API (`redirectStatusCode: 308`)
- [x] 4.2 Spaceship API PUT returned 204; re-list confirms exactly `A @ 76.76.21.21`
      + `CNAME www cname.vercel-dns.com` (ttl 1800)
- [x] 4.3 Verified: apex 200 with valid cert (ssl_verify_result=0); www 308 → apex
- [x] 4.4 Preview URL flipped + redeployed; `alexwedderburn.com` string confirmed baked
      into the served studio bundle; CORS covers apex; localhost + .vercel.app kept
- [ ] 4.5 Owner: full Presentation round-trip on https://alexwedderburn.com/upload
      (studio now lands on Manage/Works; Preview is the second tab)

## 5. Cost guardrails

- [ ] 5.1 Owner (console action): verify org billing has NO payment method. Trial end
      (~2026-08-03) recorded in project memory as a non-event checkpoint
- [x] 5.2 Asserted: only free-tier features load-bearing — Presentation, orderable
      drag-reorder, Viewer token, public dataset. The new studio config only REMOVES
      surfaces (Vision, tasks, scheduled publishing); nothing Growth-only added
- [ ] 5.3 Owner: invite artist as Administrator (their Google email) when ready —
      unblocks handoff, not launch

## Dependencies

1 → 2 → 3 → 4; 5.1–5.2 any time after 3; 5.3 independent.
