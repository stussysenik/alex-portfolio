import groq from 'groq'
import type { SiteSettings, Work } from '~/types/content'
import { seedSettings, seedWorks } from '~/lib/seed'

/**
 * Headless data layer.
 *
 * Works + settings live in Sanity. With a projectId configured we query the
 * studio through @nuxtjs/sanity's `useSanityQuery` — which also carries the
 * stega encoding + live-preview reactivity that powers the Studio's
 * Presentation click-to-edit overlays. With no projectId we serve the local
 * seed so the site runs with zero credentials. Either way the caller gets one
 * `data` ref; the seed fallback for an empty studio lives in the page.
 */

export type Content = { works: Work[]; settings: SiteSettings | null }

const contentQuery = groq`{
  "works": *[_type == "work"] | order(orderRank){
    "id": _id,
    name,
    artist,
    youtubeId,
    "poster": poster.asset->url,
    "alt": coalesce(alt, name)
  },
  "settings": *[_type == "siteSettings"][0]{
    nav[]{ label, to },
    contact{ email, note }
  }
}`

export function useContent() {
  const { sanity } = useRuntimeConfig().public
  const live = Boolean(sanity?.projectId)

  // Seed mode: no network, no credentials — just the local content.
  if (!live) {
    return useAsyncData<Content>('content', async () => ({
      works: seedWorks,
      settings: seedSettings,
    }))
  }

  // Live mode: query the studio. Stega (invisible click-to-edit encoding) is
  // opted into per-request: only preview sessions get encoded strings — the
  // module's client-level default would otherwise stega EVERY visitor, and the
  // zero-width characters break text wrapping (titles clip at the viewport).
  const visualEditing = useSanityVisualEditingState()
  return useSanityQuery<Content>(contentQuery, undefined, {
    queryOptions: { stega: visualEditing?.enabled === true },
  })
}
