import { createClient } from '@sanity/client'
import groq from 'groq'
import type { SiteSettings, Work } from '~/types/content'
import { seedSettings, seedWorks } from '~/lib/seed'

/**
 * Headless data layer.
 *
 * Treat content as a backend problem: works + settings live in Sanity under
 * a template. When `NUXT_PUBLIC_SANITY_PROJECT_ID` is set we query the studio;
 * otherwise we serve the local seed so the site runs with zero credentials.
 * The shape returned is identical either way, so components never branch.
 */

const worksQuery = groq`*[_type == "work"] | order(order asc, _createdAt asc){
  "id": _id,
  "index": index,
  name,
  artist,
  youtubeId,
  "poster": poster.asset->url,
  "alt": coalesce(alt, name)
}`

const settingsQuery = groq`*[_type == "siteSettings"][0]{
  nav[]{ label, to },
  contact{ email, note }
}`

export function useContent() {
  const { sanity } = useRuntimeConfig().public
  const live = Boolean(sanity.projectId)

  return useAsyncData<{ works: Work[]; settings: SiteSettings }>(
    'content',
    async () => {
      if (!live) return { works: seedWorks, settings: seedSettings }

      const client = createClient({
        projectId: sanity.projectId,
        dataset: sanity.dataset,
        apiVersion: sanity.apiVersion,
        useCdn: true,
      })

      const [works, settings] = await Promise.all([
        client.fetch<Work[]>(worksQuery),
        client.fetch<SiteSettings>(settingsQuery),
      ])

      // Defensive: an empty studio still renders the seed rather than nothing.
      return {
        works: works?.length ? works : seedWorks,
        settings: settings ?? seedSettings,
      }
    },
    { default: () => ({ works: seedWorks, settings: seedSettings }) },
  )
}
