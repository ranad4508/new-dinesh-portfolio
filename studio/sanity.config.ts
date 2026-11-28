import {visionTool} from '@sanity/vision'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {cloudinarySchemaPlugin} from 'sanity-plugin-cloudinary'

import {schemaTypes} from './schemaTypes'
import {singletonTypes, structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Dinesh Portfolio',

  projectId: 'ky66ola8',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    visionTool(),
    // Adds the `cloudinary.asset` field type (media-library picker). Cloud name and API key are read
    // from a private document in the dataset (seeded by `npm run seed`) — no secret lives in this file.
    cloudinarySchemaPlugin(),
  ],

  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "New document" menu.
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Singletons can't be deleted or duplicated — only edited and published.
    actions: (input, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
