# Design: launch-production-site

## Context

Three systems meet here — Sanity (project `s4qb2exh`, dataset `production`, public),
Vercel (linked project `alex-portfolio`, build = `pnpm vercel-build`: studio build →
integrate into `public/` → nuxt build), and Spaceship (registrar/DNS for
`alexwedderburn.com`, API credential verified, zero existing records). All feature code
already exists; this change is wiring, verification, and posture.

## Decisions

### D1 — Verification before deployment, local first
The Presentation round-trip is exercised locally (:3333 studio ↔ :3000 site) before any
deploy. Rationale: isolates variables — if it works locally, a prod failure can only be
env vars, CORS, or the `/upload` rewrite, never feature code. Studio login is Google
(interactive), so round-trip scenarios are executed by the owner in the browser against
a written protocol; server logs and CDN queries provide the terminal-verified half.

### D2 — Domain layout C, apex canonical
`alexwedderburn.com` is the canonical URL via `A @ → 76.76.21.21` (DNS forbids apex
CNAME); `www` is `CNAME → cname.vercel-dns.com` and 308-redirects to apex (Vercel
default when apex is primary). Two records, both created through the Spaceship API
(`PUT /api/v1/dns/records/alexwedderburn.com`) as one-off calls during apply — no DNS
script enters the repo (single-use automation is not worth owning).

### D3 — Env var topology (7 vars, one secret)
| Var | Consumer | Value |
|---|---|---|
| NUXT_PUBLIC_SANITY_PROJECT_ID | site (runtime) | s4qb2exh |
| NUXT_PUBLIC_SANITY_DATASET | site (runtime) | production |
| NUXT_PUBLIC_SANITY_STUDIO_URL | site (runtime) | /upload |
| SANITY_VIEWER_TOKEN | site (server-only) | secret; read-only Viewer role |
| SANITY_STUDIO_PROJECT_ID | studio (build-time) | s4qb2exh |
| SANITY_STUDIO_DATASET | studio (build-time) | production |
| SANITY_STUDIO_PREVIEW_URL | studio (build-time) | https://alexwedderburn.com |

`SANITY_STUDIO_*` are baked into the static studio at build time — they must be set on
Vercel *before* the first build, and changing the preview URL requires a redeploy.
The Viewer token is the only secret and never enters the client bundle (module keeps it
server-side). Spaceship credentials stay in local `.env.local` only — they are operator
tooling, not application config, and are never set on Vercel.

### D4 — Ordering: deploy on the .vercel.app URL first, then DNS
Deploy and smoke-test on the assigned `*.vercel.app` URL before touching DNS. The studio
preview URL and CORS then flip to `https://alexwedderburn.com` and a redeploy bakes it
in. Rationale: DNS propagation and cert issuance are the only slow, partially observable
steps — everything else is verified before they begin, so a DNS-stage failure has exactly
one suspect. This costs one extra deploy; acceptable.

### D5 — Stay-free is a posture, not a plugin
No payment method goes on the Sanity org (hard-$0: overages impossible; quota breach
pauses service until monthly reset instead of billing). The auto-started Growth trial
ending (~2026-08-03) is a designed non-event: dataset already public, artist already
Admin, no Growth-only features in use. Free-tier ceilings (500k CDN req/mo, 10 GB
bandwidth, 20 GB assets) exceed portfolio needs by orders of magnitude. Vercel stays on
Hobby. Nothing to build — the requirement pins the posture so future changes don't
accidentally violate it.

## Risks

- **Presentation fails only in prod** — mitigated by D4 ordering; suspects reduced to
  CORS origins, `/upload` rewrite, baked preview URL.
- **Stale trial features** — a Growth-only capability could silently work today and die
  2026-08-03; mitigated by the cost-guardrails scenarios asserting only free-tier
  features are load-bearing.
- **DNS propagation window** — apex/www records are new (no prior traffic), so there is
  no cutover risk, only wait time.
