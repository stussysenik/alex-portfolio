import { createElement } from 'react'
import { defineField, defineType } from 'sanity'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'
import { youtubeId } from '../lib/youtube'

/**
 * work — one portfolio entry / moving-image piece.
 *
 * Order is a drag-reorderable rank (orderRankField) rather than a manual
 * number. The YouTube field takes a pasted link OR a bare id; it's validated to
 * ensure a real 11-char id is extractable, and the front-end normalises it at
 * render (see app/lib/youtube.ts) so visitors always get a clean embed.
 */
export const work = defineType({
  name: 'work',
  title: 'Work',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: 'work' }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Song / piece title.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'artist',
      title: 'Artist',
      type: 'string',
      description: 'Artist / credit line.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'youtubeId',
      title: 'YouTube link',
      type: 'string',
      description: 'Paste the full YouTube link — or the 11-character ID.',
      validation: (r) =>
        r
          .required()
          .custom((v) => (!v || youtubeId(v) ? true : 'That is not a valid YouTube link or ID.')),
    }),
    defineField({
      name: 'poster',
      title: 'Custom poster (optional)',
      type: 'image',
      options: { hotspot: true },
      description: 'Overrides the YouTube thumbnail if set.',
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Accessible description of the piece.',
    }),
  ],
  // List thumbnails: the custom poster wins; otherwise every work falls back
  // to its YouTube thumbnail, so no valid entry shows a generic document icon.
  preview: {
    select: { title: 'name', subtitle: 'artist', media: 'poster', youtube: 'youtubeId' },
    prepare({ title, subtitle, media, youtube }) {
      const id = youtubeId(youtube)
      const fallback = id
        ? createElement('img', {
            src: `https://img.youtube.com/vi/${id}/mqdefault.jpg`,
            style: { width: '100%', height: '100%', objectFit: 'cover' },
          })
        : undefined
      return { title, subtitle, media: media?.asset ? media : fallback }
    },
  },
})
