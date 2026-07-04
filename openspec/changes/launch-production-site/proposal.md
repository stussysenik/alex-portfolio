# Proposal: launch-production-site

## Why

The Sanity CMS build (studio at `/upload`, `@nuxtjs/sanity` site) is code-complete and
verified against the real project `s4qb2exh` locally — content imported, published reads
serving from the public CDN, visual editing enabled. What remains is everything between
"works on my machine" and "the artist manages their live site": proving the Presentation
round-trip, deploying to Vercel, and pointing the owned domain `alexwedderburn.com` at it.
Nothing is committed yet; the working tree holds the entire integrated feature.

## What Changes

- **Presentation preview** — verify the full edit → live draft preview → click-to-edit →
  publish loop, first locally (:3333 ↔ :3000), then on production. No feature code is
  expected to change; this is verification with fix-on-failure.
- **Production deployment** — commit the integrated tree to `main`, set the 7 Sanity env
  vars on the linked Vercel project (`alex-portfolio`, team `mxzou`), deploy, and smoke-test
  `/` (SSR from Sanity) and `/upload` (studio shell + assets).
- **Custom domain** — layout C on `alexwedderburn.com` via the Spaceship DNS API
  (verified credential, empty record set): apex `A @ → 76.76.21.21` canonical +
  `CNAME www → cname.vercel-dns.com` with Vercel-managed redirect and certificate.
  Then re-point `SANITY_STUDIO_PREVIEW_URL` and Sanity CORS at the real origin.
- **Cost guardrails** — codify the stay-free posture: no payment method on the org, the
  Growth-trial expiry (~2026-08-03) is a designed non-event, free-tier quotas documented.

## Impact

- Affected specs: `presentation-preview`, `production-deployment`, `custom-domain`,
  `cost-guardrails` (all new capabilities).
- Affected code: none expected. Env/DNS/console configuration + one git commit.
  Any code change discovered during verification is scoped to fixing the failing scenario.
- Out of scope: artist invitation timing (console action, owner's call), Vercel CLI
  upgrade, any new studio features.
