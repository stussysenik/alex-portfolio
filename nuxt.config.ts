// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  modules: ['@unocss/nuxt', '@nuxt/fonts'],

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

  // Headless backend wiring. Falls back to local seed when unset, so the
  // site runs with zero credentials and "connects" the moment you add a
  // Sanity project id (see /sanity studio + composables/useWorks).
  runtimeConfig: {
    public: {
      sanity: {
        projectId: process.env.NUXT_PUBLIC_SANITY_PROJECT_ID || '',
        dataset: process.env.NUXT_PUBLIC_SANITY_DATASET || 'production',
        apiVersion: '2024-10-01',
      },
    },
  },

  typescript: { strict: true },
})
