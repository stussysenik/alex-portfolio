# custom-domain

## ADDED Requirements

### Requirement: alexwedderburn.com is the canonical origin
The production site SHALL be served at `https://alexwedderburn.com` (apex canonical)
with `www.alexwedderburn.com` permanently redirecting to it, using DNS records
managed through the Spaceship API: `A @ → 76.76.21.21` and
`CNAME www → cname.vercel-dns.com`.

#### Scenario: Apex serves the site over TLS
- **WHEN** a visitor requests `https://alexwedderburn.com`
- **THEN** the response is 200 with a valid certificate serving the portfolio

#### Scenario: www redirects to apex
- **WHEN** a visitor requests `https://www.alexwedderburn.com`
- **THEN** the response is a 308 redirect to `https://alexwedderburn.com`

#### Scenario: DNS records are verifiable via the registrar API
- **WHEN** the Spaceship DNS records for the domain are listed via its API
- **THEN** exactly the apex A record and the www CNAME defined above are present

### Requirement: Studio preview targets the canonical domain
After the domain is live, the studio's Presentation preview SHALL target
`https://alexwedderburn.com`, and the canonical origin SHALL be authorized in
Sanity CORS with credentials.

#### Scenario: Presentation on the live domain
- **WHEN** the owner opens `https://alexwedderburn.com/upload` and starts Presentation
- **THEN** the preview pane loads the canonical site and the full edit → preview →
  publish loop succeeds
