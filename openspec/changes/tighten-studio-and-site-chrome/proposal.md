# Proposal: tighten-studio-and-site-chrome

## Why

The site and studio are code-complete but three things stand between here and handing
`alexwedderburn.com/upload` to the artist:

1. **Live-mode text clips.** With Sanity connected, work titles overflow and clip at the
   viewport edge (e.g. "just obliterate" on the first work). Prime suspect: `stega: true`
   in `nuxt.config.ts` encodes invisible characters into every string on every request,
   turning titles into unbreakable runs. Seed mode (plain strings) wraps fine.
2. **The studio is not the intentional interface it should be.** It opens on Presentation
   (where works can be edited but not created or reordered — the artist went looking for a
   "+" that isn't there), ships the Vision GROQ playground to a non-technical artist, shows
   generic page icons instead of video thumbnails, and leaves Sanity's collaboration chrome
   (tasks, scheduled publishing) enabled.
3. **The ⌘K design devtool is live on the main page in dev** (`import.meta.dev ||
   ?devtools`) — it should exist only behind its explicit toggle.

Deployment itself is already specced in `launch-production-site` (in flight, 2/18); this
change is the code that must land before those deploy tasks run.

## What Changes

- **Two-room studio (decision: option B, owner-approved).** Structure tool renamed
  **"Manage"** becomes the default tab, opening on the Works orderable list (create,
  edit, drag-reorder — all supported primitives, no unstable APIs). Presentation renamed
  **"Preview"** stays one click away for live click-to-edit. List order: Works →
  Site settings → Artist guide.
- **Deterministic studio chrome.** Vision tool mounts only in dev; scheduled publishing
  and tasks surfaces disabled; singletons (guide, site settings) cannot be duplicated or
  deleted from the UI.
- **Video thumbnails by default.** Work previews fall back to the YouTube thumbnail when
  no custom poster is set, so every list shows the actual video frame.
- **Stega/title fix.** Steganographic encoding reaches only preview sessions; production
  visitors get clean strings and titles that wrap instead of clipping. Runtime-verified.
- **⌘K devtool behind its toggle only.** `?devtools` is the sole gate, in every
  environment; without it no listener, styles, or fonts are injected.

## Impact

- Affected specs: `studio-experience`, `design-devtool`, `site-typography` (all new).
- Affected code: `studio/sanity.config.ts`, `studio/structure.ts`,
  `studio/schemaTypes/work.ts`, `nuxt.config.ts`, `app/components/Devtools.client.vue`.
- Relationship: blocks `launch-production-site` tasks §3–§4 (deploy/domain) — this change
  lands first, then that change's remaining tasks execute unchanged.
- Out of scope: custom Presentation navigator (rejected option A), new schema fields,
  artist invitation timing.
