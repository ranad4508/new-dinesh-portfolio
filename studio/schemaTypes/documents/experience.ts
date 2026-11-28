import {CaseIcon} from '@sanity/icons/Case'
import {defineField, defineType} from 'sanity'

import {stringArrayField} from '../lib/validation'

export const experience = defineType({
  name: 'experience',
  title: 'Work experience',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({
      name: 'role',
      title: 'Job title',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: 'company',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: 'logo',
      title: 'Company logo',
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
      name: 'startDate',
      title: 'Start date',
      type: 'date',
      options: {dateFormat: 'MMM YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End date',
      type: 'date',
      description: 'Leave empty if you still work here — it will show as "Present".',
      options: {dateFormat: 'MMM YYYY'},
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = (context.document as {startDate?: string} | undefined)?.startDate
          if (end && start && end < start) return 'The end date must be after the start date.'
          return true
        }),
    }),
    stringArrayField({
      name: 'bullets',
      title: 'What you did',
      description: 'Short, factual bullet points.',
      min: 1,
      max: 8,
      itemMin: 10,
      itemMax: 200,
    }),
    stringArrayField({name: 'tech', title: 'Tech used', max: 10, itemMax: 24}),
  ],
  orderings: [{title: 'Start date, newest', name: 'startDesc', by: [{field: 'startDate', direction: 'desc'}]}],
  preview: {
    select: {title: 'role', company: 'company', start: 'startDate', end: 'endDate'},
    prepare: ({title, company, start, end}) => ({title, subtitle: `${company} · ${start ?? ''} – ${end ?? 'Present'}`}),
  },
})
