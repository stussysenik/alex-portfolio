import type { SiteSettings, Work } from '~/types/content'

/**
 * Local fallback content — used when no Sanity project id is configured.
 * The NAME / ARTIST strings are intentionally long (lorem-ipsum scale) so
 * the layout, spacing, wrapping and legibility get stress-tested before
 * real copy lands. YouTube ids are the parametric "host" field.
 */

export const seedWorks: Work[] = [
  {
    id: 'work-01',
    index: '01',
    name: 'Nocturne in the Key of Static Bloom',
    artist: 'Marlowe Évora & the Glasshouse Ensemble',
    youtubeId: 'ScMzIvxBSi4',
    alt: 'Macro of woven metallic mesh with an emerald rim of light.',
  },
  {
    id: 'work-02',
    index: '02',
    name: 'An Exhalation of Chromium Light, Slowed to a Whisper',
    artist: 'K. Søderström — Velour Division',
    youtubeId: 'b3rNUhDqciM',
    alt: 'Music production timeline with muted green, amber and red clips.',
  },
  {
    id: 'work-03',
    index: '03',
    name: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing',
    artist: 'Sed Do Eiusmod Tempor Incididunt Ut Labore',
    youtubeId: 'C0DPdy98e4c',
    alt: 'A faint glowing teal grid suspended in deep black space.',
  },
]

export const seedSettings: SiteSettings = {
  nav: [
    { label: 'Work', to: 'work' },
    { label: 'Contact', to: 'contact' },
  ],
  contact: {
    email: 'hello@alex.studio',
    note: 'Available for select collaborations.',
  },
}
