import { defineCliConfig } from 'sanity/cli'

/**
 * CLI config for `sanity build` / `deploy` / `dataset import`.
 * projectId/dataset come from SANITY_STUDIO_* env (set on Vercel + locally);
 * the fallback keeps `sanity build` working offline for CI/preview checks.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  deployment: { autoUpdates: false },
})
