import {CogIcon} from '@sanity/icons/Cog'
import type {StructureResolver} from 'sanity/structure'

/** Document types that exist exactly once. They get fixed IDs and can't be created or deleted. */
export const singletonTypes = new Set(['profile', 'about'])

/**
 * The Studio sidebar: the two single pages first ("Site"), then each collection of content.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio')
    .items([
      S.listItem()
        .title('Site')
        .icon(CogIcon)
        .child(
          S.list()
            .title('Site')
            .items([
              S.listItem().title('Profile & Hero').child(S.document().schemaType('profile').documentId('profile')),
              S.listItem().title('About me').child(S.document().schemaType('about').documentId('about')),
            ]),
        ),
      S.divider(),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('certificate').title('Certificates'),
      S.documentTypeListItem('experience').title('Work experience'),
      S.documentTypeListItem('education').title('Education'),
      S.documentTypeListItem('skillCategory').title('Skill groups'),
    ])
