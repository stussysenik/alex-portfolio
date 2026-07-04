import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * guide — a single, pinned "how to update your site" document for the artist.
 * Seeded with plain-language instructions via initialValue so it's populated
 * the first time it's opened; editable (history recovers any slip), and pinned
 * to the top of the studio nav via the custom structure.
 */
let k = 0
const key = () => `g${k++}`
const h3 = (text: string) => ({
  _type: 'block',
  _key: key(),
  style: 'h3',
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
})
const p = (text: string) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
})

const GUIDE_BODY = [
  p('This is your control room. Edit on the left, watch your live site update on the right, then press Publish when it looks right. Nothing is public until you publish.'),
  h3('Add or change a work'),
  p('Open “Works”, then click “＋” to add one (or click an existing work to edit it). Give it a Name and Artist, and paste the YouTube link into the YouTube field — you can paste the whole link, we grab the video for you.'),
  h3('Reorder your works'),
  p('In “Works”, drag a work by its handle to move it up or down. The order you see is the order visitors see.'),
  h3('Edit your contact details'),
  p('Open “Site settings” to change the email address and the short note under it.'),
  h3('Publishing'),
  p('Changes are saved as a draft as you type. When you’re happy, press the green Publish button. Visitors see the update the next time they load the page.'),
]

export const guide = defineType({
  name: 'guide',
  title: 'Artist guide',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'How to update your site',
    }),
    defineField({
      name: 'body',
      title: 'Guide',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      initialValue: GUIDE_BODY,
    }),
  ],
  preview: { prepare: () => ({ title: 'Artist guide', subtitle: 'How to update your site' }) },
})
