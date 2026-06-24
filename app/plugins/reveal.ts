/**
 * v-reveal — reveals an element the first time it scrolls into view.
 * The base `.reveal` class is set statically in the template (so SSR and the
 * client hydrate identically); this directive only wires the observer that
 * adds `.is-visible`. Client-only work; resolves to a no-op on the server.
 * No-JS users get the content via the <noscript> override in app.vue.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null
  const ensureObserver = () => {
    if (!import.meta.client) return null
    if (!io) {
      io = new IntersectionObserver(
        (entries, obs) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              obs.unobserve(e.target)
            }
          }
        },
        { rootMargin: '-10% 0px -10% 0px' },
      )
    }
    return io
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted: (el: HTMLElement) => {
      ensureObserver()?.observe(el)
    },
    unmounted: (el: HTMLElement) => io?.unobserve(el),
  })
})
