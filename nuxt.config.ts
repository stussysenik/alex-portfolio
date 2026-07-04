// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  modules: ['@unocss/nuxt', '@nuxt/fonts', '@nuxtjs/sanity'],

  css: ['~/assets/css/main.css'],

  // Always-dark, silent-luxury shell.
  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'dark' },
      title: 'alex',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#060708' },
        { name: 'color-scheme', content: 'dark' },
        {
          name: 'description',
          content: 'alex — selected work. A quiet, dark portfolio of moving image.',
        },
      ],
    },
  },

  // @nuxt/fonts: self-hosts + optimises. Schibsted Grotesk (display/body),
  // JetBrains Mono (the meta / "extra" type layer — nav, indices, captions).
  fonts: {
    families: [
      { name: 'Schibsted Grotesk', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] },
    ],
  },

  // Headless backend (@nuxtjs/sanity). With no projectId the module just warns
  // and the site runs entirely on the local seed (useContent gates on this);
  // set NUXT_PUBLIC_SANITY_PROJECT_ID and it "connects" — same data shape.
  // Visual editing powers the Studio's Presentation click-to-edit overlays; it
  // stays dormant until the preview cookie is set from /upload (Presentation).
  sanity: {
    projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || '',
    dataset: process.env.NUXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-10-01',
    useCdn: true,
    visualEditing: {
      studioUrl: process.env.NUXT_PUBLIC_SANITY_STUDIO_URL || '/upload',
      stega: true,
      mode: 'live-visual-editing',
      // Server-only viewer token for authenticated preview queries (unset until
      // the project is wired; the module keeps it off the client bundle).
      token: process.env.SANITY_VIEWER_TOKEN,
    },
  },

  typescript: { strict: true },
})
