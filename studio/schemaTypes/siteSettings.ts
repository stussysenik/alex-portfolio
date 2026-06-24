import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * siteSettings — the single template document for global content:
 * the edge-nav items and the contact block.
 */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({
      name: 'nav',
      title: 'Navigation',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            {
              name: 'to',
              title: 'Target',
              type: 'string',
              description: 'Section id to scroll to (e.g. "work", "contact").',
            },
          ],
          preview: { select: { title: 'label', subtitle: 'to' } },
        }),
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contact',
      type: 'object',
      fields: [
        { name: 'email', title: 'Email', type: 'string' },
        { name: 'note', title: 'Note', type: 'string' },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})
