import Snap from 'lenis/snap'

/**
 * Sectioned snapping — you can never rest between two sections.
 * Registers every [data-snap] element as a mandatory snap point on the
 * shared Lenis instance. Returns a cleanup that the caller runs on unmount.
 */
export function useSectionSnap() {
  const { $lenis } = useNuxtApp()

  const start = () => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-snap]'))
    const snap = new Snap($lenis, {
      type: 'mandatory',
      velocityThreshold: 0.4,
      duration: 1.1,
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    })
    els.forEach((el) => snap.addElement(el, { align: ['start'] }))
    return () => snap.destroy()
  }

  let stop: (() => void) | undefined
  onMounted(() => {
    // Wait a tick so async content sections exist in the DOM.
    nextTick(() => {
      stop = start()
    })
  })
  onBeforeUnmount(() => stop?.())
}

/**
 * Scroll-spy — keeps the edge nav in sync with what's on screen.
 * Watches every [data-nav] section and reports the most-centred one's id,
 * so the nav label visually matches the section you're looking at.
 */
export function useScrollSpy() {
  const active = ref<string>('')

  onMounted(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav]'))
    const ratios = new Map<HTMLElement, number>()

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(e.target as HTMLElement, e.intersectionRatio)
        let best: HTMLElement | undefined
        let max = 0
        for (const [el, r] of ratios) {
          if (r > max) {
            max = r
            best = el
          }
        }
        if (best && max > 0.25) active.value = best.dataset.nav ?? ''
      },
      { threshold: [0.25, 0.5, 0.75] },
    )

    sections.forEach((s) => io.observe(s))
    onBeforeUnmount(() => io.disconnect())
  })

  return active
}

/**
 * Click-to-scroll — glide to the section a nav item points at,
 * using Lenis so it shares the same weighted easing as wheel scroll.
 */
export function useScrollTo() {
  const { $lenis } = useNuxtApp()
  return (to: string) => {
    const target = document.querySelector<HTMLElement>(`[data-nav="${to}"]`)
    if (target) $lenis.scrollTo(target, { offset: 0, duration: 1.2 })
  }
}
