import { defineField, defineType } from 'sanity'

/**
 * work — one portfolio entry / moving-image piece.
 * The youtubeId is the parametric "host" field that drives the front-end embed.
 */
export const work = defineType({
  name: 'work',
  title: 'Work',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Sort position (ascending).',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'index',
      title: 'Index label',
      type: 'string',
      description: 'Two-digit label shown in the mono meta layer, e.g. "01".',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      description: 'Parametric headline text.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'artist',
      title: 'Artist',
      type: 'string',
      description: 'Parametric sub-headline text.',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'youtubeId',
      title: 'YouTube ID',
      type: 'string',
      description: 'The 11-character video id from the YouTube URL (the host).',
      validation: (r) => r.required().length(11),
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
  preview: {
    select: { title: 'name', subtitle: 'artist', media: 'poster' },
  },
})
