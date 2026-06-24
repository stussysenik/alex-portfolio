import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes'

/**
 * Sanity Studio for the alex portfolio.
 *
 * Setup:
 *   1. cd studio && npm install
 *   2. Set projectId below (or via SANITY_STUDIO_PROJECT_ID) from sanity.io/manage.
 *   3. npm run dev  → studio at http://localhost:3333
 *
 * Then point the Nuxt app at the same project via .env:
 *   NUXT_PUBLIC_SANITY_PROJECT_ID=<projectId>
 *   NUXT_PUBLIC_SANITY_DATASET=production
 */
export default defineConfig({
  name: 'alex-portfolio',
  title: 'alex — portfolio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
})
