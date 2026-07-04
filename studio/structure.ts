import type { StructureResolver } from 'sanity/structure'
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list'

/**
 * Studio nav:
 *   Artist guide (pinned, singleton)
 *   ─────────
 *   Works       (drag-to-reorder list)
 *   Site settings (singleton)
 */
export const structure: StructureResolver = (S, context) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Artist guide')
        .id('guide')
        .child(S.document().schemaType('guide').documentId('guide')),
      S.divider(),
      orderableDocumentListDeskItem({ type: 'work', title: 'Works', S, context }),
      S.listItem()
        .title('Site settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
    ])
