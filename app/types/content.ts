/** Content model — the shape the whole page (and Sanity) speaks. */

export type Work = {
  id: string
  /** Two-digit index shown in the mono meta layer. */
  index: string
  /** Parametric headline text. */
  name: string
  /** Parametric sub-headline text. */
  artist: string
  /** YouTube video id — the host. Drives the facade embed. */
  youtubeId: string
  /** Optional custom poster; falls back to the YouTube thumbnail. */
  poster?: string
  /** Accessible description of the piece. */
  alt: string
}

export type SiteSettings = {
  /** Vertical-edge nav items, in order. */
  nav: { label: string; to: string }[]
  contact: { email: string; note: string }
}
