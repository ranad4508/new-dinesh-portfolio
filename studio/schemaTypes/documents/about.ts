import {InfoOutlineIcon} from '@sanity/icons/InfoOutline'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {aboutIconOptions} from '../iconKeys'
import {stringArrayField} from '../lib/validation'

/** Singleton: the About section — your story, focus areas and quick facts. */
export const about = defineType({
  name: 'about',
  title: 'About me',
  type: 'document',
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Portrait',
      type: 'cloudImage',
      description: 'Photo shown beside your story. A portrait-oriented photo works best.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lead',
      title: 'Opening line',
      type: 'text',
      rows: 3,
      description: 'The large sentence at the top of your story.',
      validation: (rule) => rule.required().min(30).max(220),
    }),
    stringArrayField({
      name: 'paragraphs',
      title: 'Story paragraphs',
      min: 1,
      max: 4,
      itemMin: 30,
      itemMax: 500,
      multiline: true,
    }),
    defineField({
      name: 'pillars',
      title: 'What I do',
      type: 'array',
      description: 'The focus-area cards (works best with 3).',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required().min(3).max(40)}),
            defineField({
              name: 'icon',
              type: 'string',
              options: {list: [...aboutIconOptions]},
              initialValue: 'layers',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required().min(20).max(220),
            }),
            stringArrayField({name: 'tags', title: 'Tags', max: 8, itemMax: 24}),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
      validation: (rule) => rule.required().min(1).max(6),
    }),
    defineField({
      name: 'facts',
      title: 'Quick facts',
      type: 'array',
      description: 'Small cards under your story, e.g. location and education (works best with 3).',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required().max(30)}),
            defineField({
              name: 'icon',
              type: 'string',
              options: {list: [...aboutIconOptions]},
              initialValue: 'map-pin',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'value', type: 'string', validation: (rule) => rule.required().max(50)}),
            defineField({
              name: 'detail',
              type: 'string',
              description: 'Optional second line.',
              validation: (rule) => rule.max(60),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
  ],
  preview: {prepare: () => ({title: 'About me'})},
})
