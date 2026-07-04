# Tasks: tighten-studio-and-site-chrome

## 1. Title clipping (site-typography)

- [x] 1.1 Reproduced: cookie-free SSR title = 703 chars, 688 zero-width stega chars
      ("just obliterate"). Module client config stegas EVERY visitor; per-fetch
      gate strips `undefined` so the client default wins
- [x] 1.2 Fixed in `useWorks.ts`: explicit `queryOptions.stega =
      useSanityVisualEditingState()?.enabled === true` — preview sessions keep
      click-to-edit encoding, visitors get clean strings
- [x] 1.3 Verified green: SSR title = 15 chars / 0 hidden; browser check shows no
      overflow. (Click-to-edit re-check rides with the owner's production
      Presentation round-trip, launch-production-site §3.4)

## 2. ⌘K devtool gate (design-devtool)

- [x] 2.1 `Devtools.client.vue`: enable only on `?devtools` (drop `import.meta.dev`)
- [x] 2.2 Verified in browser: without flag ⌘K inert, zero devtool style/font tags;
      with `?devtools` panel opens and persisted tweaks apply

## 3. Studio: Manage/Preview rooms + determinism (studio-experience)

- [x] 3.1 `work.ts` preview: falls back to `img.youtube.com/vi/<id>/mqdefault.jpg`
      when no poster (id via `studio/lib/youtube.ts`)
- [x] 3.2 `sanity.config.ts`: structureTool "Manage" first (default tab),
      presentationTool "Preview"; visionTool dev-only; scheduled publishing,
      tasks, and announcements disabled
- [x] 3.3 `structure.ts`: Works → Site settings → divider → Artist guide
- [x] 3.4 `document.actions`: Duplicate/Delete filtered out for `guide`/`siteSettings`
- [x] 3.5 Verified structurally: studio tsc clean, dev studio serves the new config,
      prod bundle asserts Manage/Preview titles + `scheduledPublishing:{enabled:!1}`
      + zero Vision UI code + youtube-thumb fallback. (Authed in-studio visual pass
      is the owner protocol in launch-production-site §3.4)

## 4. Gate: quality + commit

- [x] 4.1 `nuxt typecheck` ✓, studio `tsc --noEmit` ✓, oxlint ✓, full `vercel-build`
      (studio build → integrate → nuxt build) exit 0. Also fixed the malformed
      `allowBuilds` placeholders in pnpm-workspace.yaml that failed the pipeline
- [x] 4.2 Committed to `main`

## 5. Ship (executes `launch-production-site` §3–§5)

- [ ] 5.1 Resume `launch-production-site` tasks: Vercel env vars → deploy → smoke
      `/` + `/upload` → CORS → `alexwedderburn.com` DNS/cert → flip preview URL →
      cost guardrails. Track progress in that change's tasks.md

## Dependencies

1, 2, 3 independent (parallelizable); 4 after 1–3; 5 after 4.
