import type { StructureResolver } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

/**
 * Manage-room nav — the artist's daily job first:
 *   Works        (drag-to-reorder list, thumbnails, create)
 *   Site settings (singleton)
 *   ─────────
 *   Artist guide (singleton, reference reading)
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      orderableDocumentListDeskItem({ type: 'work', title: 'Works', S, context }),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      S.listItem()
        .title('Artist guide')
        .id('guide')
        .child(S.document().schemaType('guide').documentId('guide')),
    ])
