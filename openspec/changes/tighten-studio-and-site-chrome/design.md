# Design: tighten-studio-and-site-chrome

## Decision 1 — Two-room studio over a custom Presentation navigator

The artist asked to create/reorder works from inside Presentation. Sanity's only route to
that is `unstable_navigator` plus hand-rolled lexorank reordering — custom code on an
unstable API, the opposite of "deterministic". Owner chose option B: **Manage**
(structure tool, default tab: Works orderable list with +/edit/drag) and **Preview**
(presentation tool: click-to-edit against the live site). Every surface is a supported
Sanity primitive; the cost is one click between rooms.

Tab order = plugin order in `defineConfig.plugins`; titles via each tool's `title`
option. Vision is appended only when `import.meta.env.DEV` (studio is a Vite build, so
this is statically stripped from the production bundle).

## Decision 2 — Thumbnail fallback at the schema preview layer

`work.ts` preview selects `poster` only. Fix in `preview.prepare`: when no poster asset
exists, return an image element pointing at
`https://img.youtube.com/vi/<id>/mqdefault.jpg`, deriving `<id>` with the existing
`studio/lib/youtube.ts` extractor. One place, fixes every list (Manage, Preview's
"Documents on this page", search results).

## Decision 3 — Stega only in preview sessions

Hypothesis (to be runtime-confirmed first): `sanity.visualEditing.stega: true` encodes
zero-width characters into strings for **all** visitors, making titles unbreakable →
clipping under `overflow-x: hidden`. Correct posture: stega'd content only when the
Presentation preview mode is enabled (draft perspective); published reads serve clean
strings. Implementation follows @nuxtjs/sanity's supported switch for this (stega tied
to preview mode, not global), verified two ways in the browser: (a) production-mode
title contains no zero-width characters (U+200B–U+200F range) and wraps; (b) click-to-edit still works
inside Preview. If runtime evidence contradicts the hypothesis, fix the actual root
cause and keep the same acceptance scenarios — the spec is about outcomes, not the
suspect.

## Decision 4 — Devtool gate: explicit toggle only

`enabled = import.meta.dev || ?devtools` becomes `enabled = ?devtools`. Rationale: the
owner wants the main page clean everywhere; the flag works identically in dev and prod,
so nothing is lost except accidental ⌘K collisions. localStorage persistence and the
tool's internals are untouched.

## Sequencing

This change is pure code and lands as one commit, then `launch-production-site` §3–§5
(env → deploy → smoke → domain → CORS) executes on top of it. Its studio smoke tests
inherit the new tab names.
