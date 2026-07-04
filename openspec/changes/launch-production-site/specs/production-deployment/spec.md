# production-deployment

## ADDED Requirements

### Requirement: One deployment serves site and studio
The Vercel production deployment SHALL serve the Nuxt site at `/` (SSR from Sanity)
and the static Sanity Studio at `/upload` (SPA with deep-link rewrite) from a single
project, built by `pnpm vercel-build`.

#### Scenario: Site root serves Sanity content
- **WHEN** a visitor requests `/` on the production URL
- **THEN** the response is 200 with works server-rendered from the Sanity dataset

#### Scenario: Studio deep link survives the SPA rewrite
- **WHEN** a visitor requests `/upload/structure` directly
- **THEN** the response is 200 serving the studio shell (not a 404)

### Requirement: Environment configuration is complete before first build
All seven Sanity environment variables SHALL be set on the Vercel project before the
production build runs, because `SANITY_STUDIO_*` values are baked into the static
studio at build time; the Viewer token SHALL exist only as a server-side variable.

#### Scenario: Studio build embeds project and preview URL
- **WHEN** the production build completes
- **THEN** the served studio connects to project `s4qb2exh`/`production` and its
  Presentation preview points at the configured `SANITY_STUDIO_PREVIEW_URL`

#### Scenario: Viewer token never reaches the client
- **WHEN** the deployed site's client bundle and page payloads are inspected
- **THEN** the `SANITY_VIEWER_TOKEN` value appears nowhere in client-delivered assets

### Requirement: Production origins are authorized in Sanity CORS
Every origin that hosts the studio or preview SHALL be present in the Sanity
project's CORS origins with credentials allowed, and no unused origins are removed
during launch.

#### Scenario: Prod studio can authenticate
- **WHEN** the owner opens `/upload` on a production origin listed in CORS
- **THEN** Google login and document reads/writes succeed with no CORS errors
