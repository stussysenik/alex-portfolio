# cost-guardrails

## ADDED Requirements

### Requirement: The stack runs at zero recurring cost
The production stack SHALL operate entirely on free tiers: Sanity Free plan (no
payment method on the organization, so overages are impossible) and Vercel Hobby.
Only free-tier Sanity features may be load-bearing: Presentation, orderable
drag-reorder, Viewer tokens, public dataset CDN reads.

#### Scenario: No payment method means hard-zero billing
- **WHEN** the Sanity organization's billing settings are inspected
- **THEN** no payment method is configured and the plan is Free (or Growth trial
  pending automatic downgrade)

#### Scenario: Growth-trial expiry is a non-event
- **WHEN** the auto-started Growth trial ends (~2026-08-03) and the project
  downgrades to Free
- **THEN** the site, studio, Presentation preview, and artist Admin access continue
  to function unchanged, because no Growth-only feature is load-bearing

#### Scenario: Quota breach pauses, never bills
- **WHEN** a free-tier quota (500k CDN requests/mo, 10 GB bandwidth, 20 GB assets)
  is exceeded
- **THEN** the affected functionality pauses until the monthly reset with zero
  charges incurred
