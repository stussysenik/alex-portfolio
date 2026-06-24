import Lenis from 'lenis'

/**
 * Lenis — the smooth, weighted scroll that the "silent luxury" feel rides on.
 * One instance for the app lifetime, driven by a single rAF loop. Sectioned
 * snapping is layered on top in the page (see useSectionSnap). Honours
 * prefers-reduced-motion by dropping to native scroll.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const lenis = new Lenis({
    duration: 1.15,
    // expo-out — the luxe easing, mirrored from --ease-luxe.
    easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    smoothWheel: !reduce,
    syncTouch: false,
    touchMultiplier: 1.5,
  })

  let frame = 0
  const raf = (time: number) => {
    lenis.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)

  nuxtApp.hook('app:unmounted', () => {
    cancelAnimationFrame(frame)
    lenis.destroy()
  })

  return {
    provide: { lenis },
  }
})

declare module '#app' {
  interface NuxtApp {
    $lenis: Lenis
  }
}
declare module 'vue' {
  interface ComponentCustomProperties {
    $lenis: Lenis
  }
}
