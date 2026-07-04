import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { seedWorks, seedSettings } from '../../app/lib/seed.ts'

/**
 * Turn the site's local seed (app/lib/seed.ts — the single source of truth) into
 * ndjson for the initial `sanity dataset import`. Works get evenly-spaced
 * LexoRank order values so the drag-reorder list starts in seed order; the
 * guide singleton isn't emitted (it self-populates from its schema initialValue).
 *
 * Run:  node scripts/seed-to-ndjson.ts   → writes import/seed.ndjson
 * Then: pnpm import                       → sanity dataset import
 */
const require = createRequire(import.meta.url)
const { LexoRank } = createRequire(require.resolve('@sanity/orderable-document-list'))('lexorank')

const here = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(here, '../import')
const outFile = resolve(outDir, 'seed.ndjson')

const docs: Record<string, unknown>[] = []
let rank = LexoRank.middle()

for (const w of seedWorks) {
  const doc: Record<string, unknown> = {
    _type: 'work',
    _id: w.id,
    name: w.name,
    artist: w.artist,
    youtubeId: w.youtubeId,
    orderRank: rank.toString(),
  }
  if (w.alt) doc.alt = w.alt
  docs.push(doc)
  rank = rank.genNext()
}

docs.push({
  _type: 'siteSettings',
  _id: 'siteSettings',
  nav: seedSettings.nav.map((n, i) => ({ _key: `nav${i}`, ...n })),
  contact: seedSettings.contact,
})

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, docs.map((d) => JSON.stringify(d)).join('\n') + '\n')
console.log(`Wrote ${docs.length} documents → ${outFile}`)
