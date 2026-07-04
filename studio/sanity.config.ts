import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { presentationTool, defineLocations } from 'sanity/presentation'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
import { structure } from './structure'

/**
 * Sanity Studio for the alex portfolio — served static at /upload on the same
 * Vercel deployment (basePath below + an SPA rewrite).
 *
 * Setup:
 *   1. cd studio && pnpm install
 *   2. Set SANITY_STUDIO_PROJECT_ID (from sanity.io/manage) — or edit the
 *      fallback below. SANITY_STUDIO_PREVIEW_URL points Presentation at the
 *      running site ('http://localhost:3000' in dev; the prod URL live).
 *   3. pnpm dev  → studio at http://localhost:3333/upload
 *
 * Presentation is the default workspace: content forms on the left, the live
 * site on the right, with click-to-edit overlays (powered by the Nuxt app's
 * @nuxtjs/sanity visual editing + the /preview/enable endpoint).
 */
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const previewOrigin = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000'

// Documents that must exist exactly once — no "create new" entries for them.
const SINGLETONS = new Set(['guide', 'siteSettings'])

export default defineConfig({
  name: 'alex-portfolio',
  title: 'alex — portfolio',
  basePath: '/upload',
  projectId,
  dataset,
  plugins: [
    presentationTool({
      previewUrl: {
        initial: previewOrigin,
        previewMode: { enable: '/preview/enable' },
      },
      resolve: {
        locations: {
          work: defineLocations({
            select: { name: 'name' },
            resolve: (doc) => ({
              locations: [{ title: doc?.name || 'Untitled work', href: '/' }],
            }),
          }),
          siteSettings: defineLocations({
            select: {},
            resolve: () => ({ locations: [{ title: 'Homepage', href: '/' }] }),
          }),
        },
      },
    }),
    structureTool({ structure }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter((t) => !SINGLETONS.has(t.schemaType)),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((t) => !SINGLETONS.has(t.templateId))
        : prev,
  },
})
