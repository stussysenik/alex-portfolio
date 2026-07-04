import { cp, mkdir, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Fold the built Sanity Studio into the Nuxt public dir so both ship from one
 * Vercel deployment. The studio references its assets at root-absolute
 * `/static/*` and its entry is served at `/upload`, so we mirror exactly that:
 *   studio/dist/static     → public/static      (served at /static/*)
 *   studio/dist/index.html → public/upload/index.html  (served at /upload)
 *
 * Run after `sanity build` (see the `vercel-build` script). These outputs are
 * generated + gitignored.
 */
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'studio/dist')
const pub = resolve(root, 'public')

if (!existsSync(resolve(dist, 'index.html'))) {
  console.error('✗ studio/dist not found — build the studio first (pnpm --dir studio build).')
  process.exit(1)
}

await rm(resolve(pub, 'static'), { recursive: true, force: true })
await rm(resolve(pub, 'upload'), { recursive: true, force: true })
await mkdir(resolve(pub, 'upload'), { recursive: true })
await cp(resolve(dist, 'static'), resolve(pub, 'static'), { recursive: true })
await cp(resolve(dist, 'index.html'), resolve(pub, 'upload/index.html'))

console.log('✔ Studio integrated → public/upload/index.html + public/static/*')
