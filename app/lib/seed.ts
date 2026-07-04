import type { SiteSettings, Work } from '~/types/content'

/**
 * Local fallback content — used when no Sanity project id is configured, and
 * the source for the initial `sanity dataset import`. Order here is the order
 * on the page (Sanity later drives it via drag-reorder / orderRank).
 */

export const seedWorks: Work[] = [
  {
    id: 'work-01',
    name: 'just obliterate',
    artist: 'DAMON R.',
    youtubeId: 'QtH90ucA_Ns',
    alt: '',
  },
  {
    id: 'work-02',
    name: 'days',
    artist: 'SUZY SHEER',
    youtubeId: 'Gntlh3drCMg',
    alt: '',
  },
  {
    id: 'work-03',
    name: 'missing (instrumental)',
    artist: 'EVERYTHING BUT THE GIRL',
    youtubeId: 'ghOh-h964YQ',
    alt: '',
  },
  {
    id: 'work-04',
    name: 'exhale',
    artist: 'NOAH WEDD',
    youtubeId: 'N-_oaX46r6I',
    alt: '',
  },
  {
    id: 'work-05',
    name: 'what I need',
    artist: 'NOAH WEDD',
    youtubeId: 'WXGUntDEalk',
    alt: '',
  },
  {
    id: 'work-06',
    name: 'energy',
    artist: 'NOAH WEDD',
    youtubeId: 'lqcisQjz9Ow',
    alt: '',
  },
]

export const seedSettings: SiteSettings = {
  nav: [
    { label: 'Work', to: 'work' },
    { label: 'Contact', to: 'contact' },
  ],
  contact: {
    email: 'Alexwedd19@gmail.com',
    note: 'TBD',
  },
}
