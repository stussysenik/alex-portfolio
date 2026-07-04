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
 * Two intentional rooms, in artist language:
 *   Manage  (default) — the Works list: create, edit, drag-to-reorder.
 *   Preview           — the live site with click-to-edit overlays (powered by
 *                       the Nuxt app's visual editing + /preview/enable).
 * Everything else (Vision, tasks, scheduled publishing, announcements) is
 * dev-only or disabled — the artist sees exactly these two surfaces.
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
    structureTool({ structure, title: 'Manage' }),
    presentationTool({
      title: 'Preview',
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
    // GROQ playground for developers only — never in the artist's studio.
    ...(process.env.NODE_ENV !== 'production' ? [visionTool()] : []),
  ],
  // Collaboration chrome off: the studio is a deterministic two-room tool.
  scheduledPublishing: { enabled: false },
  tasks: { enabled: false },
  announcements: { enabled: false },
  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter((t) => !SINGLETONS.has(t.schemaType)),
  },
  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((t) => !SINGLETONS.has(t.templateId))
        : prev,
    // Singletons can never be duplicated or deleted from the UI.
    actions: (prev, { schemaType }) =>
      SINGLETONS.has(schemaType)
        ? prev.filter((a) => a.action !== 'duplicate' && a.action !== 'delete')
        : prev,
  },
})
