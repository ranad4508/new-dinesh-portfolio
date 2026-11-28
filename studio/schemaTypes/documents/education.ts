import {BookIcon} from '@sanity/icons/Book'
import {defineField, defineType} from 'sanity'

import {currentYear, stringArrayField} from '../lib/validation'

export const education = defineType({
  name: 'education',
  title: 'Education',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'degree',
      title: 'Degree / level',
      type: 'string',
      validation: (rule) => rule.required().min(3).max(80),
    }),
    defineField({
      name: 'institution',
      type: 'string',
      validation: (rule) => rule.required().min(3).max(80),
    }),
    defineField({
      name: 'location',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: 'logo',
      title: 'Logo or photo',
      type: 'cloudImage',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logoFit',
      title: 'Logo fit',
      type: 'string',
      description: '"Contain" shows the whole logo; "Cover" fills the tile (for photos).',
      options: {list: [{title: 'Contain (logos)', value: 'contain'}, {title: 'Cover (photos)', value: 'cover'}], layout: 'radio'},
      initialValue: 'contain',
    }),
    defineField({
      name: 'startYear',
      type: 'number',
      validation: (rule) => rule.required().integer().min(1990).max(currentYear + 6),
    }),
    defineField({
      name: 'endYear',
      type: 'number',
      validation: (rule) =>
        rule
          .required()
          .integer()
          .min(1990)
          .max(currentYear + 8)
          .custom((end, context) => {
            const start = (context.document as {startYear?: number} | undefined)?.startYear
            return start && typeof end === 'number' && end < start
              ? 'The end year cannot be before the start year.'
              : true
          }),
    }),
    stringArrayField({
      name: 'highlights',
      title: 'Highlights',
      description: 'Achievements, clubs, results.',
      max: 6,
      itemMax: 100,
    }),
  ],
  orderings: [{title: 'End year, newest', name: 'endDesc', by: [{field: 'endYear', direction: 'desc'}]}],
  preview: {
    select: {title: 'degree', institution: 'institution', start: 'startYear', end: 'endYear'},
    prepare: ({title, institution, start, end}) => ({title, subtitle: `${institution} · ${start}–${end}`}),
  },
})
