import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {defineField, defineType} from 'sanity'

import {httpUrl, stringArrayField} from '../lib/validation'

export const certificate = defineType({
  name: 'certificate',
  title: 'Certificate',
  type: 'document',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'The course or certificate name exactly as printed on it.',
      validation: (rule) => rule.required().min(3).max(100),
    }),
    defineField({
      name: 'issuer',
      type: 'string',
      description: 'Who issued it, e.g. "Udemy".',
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: 'issueDate',
      title: 'Issue date',
      type: 'date',
      description: 'The date printed on the certificate. The newest certificate is featured.',
      options: {dateFormat: 'MMM YYYY'},
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            value && new Date(value) > new Date() ? 'The issue date cannot be in the future.' : true,
          ),
    }),
    defineField({
      name: 'image',
      title: 'Certificate image',
      type: 'cloudImage',
      description: 'A clear scan or screenshot of the certificate.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'thumbFocusY',
      title: 'Thumbnail focus',
      type: 'number',
      description:
        'Which part of a tall certificate shows in the grid thumbnail: 0 = top, 100 = bottom. Use it to keep the course name in view.',
      initialValue: 0,
      validation: (rule) => rule.min(0).max(100),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().min(20).max(260),
    }),
    stringArrayField({
      name: 'skills',
      title: 'Topics',
      description: 'Only topics actually covered by the certificate.',
      max: 6,
      itemMax: 30,
    }),
    defineField({
      name: 'duration',
      type: 'string',
      description: 'Optional, e.g. "14.5 hours".',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'kind',
      title: 'Document type',
      type: 'string',
      description: 'Optional badge, e.g. "Certificate of completion".',
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: 'credentialUrl',
      title: 'Verification link',
      type: 'url',
      description: 'Optional public link where the certificate can be verified.',
      validation: (rule) => httpUrl(rule),
    }),
  ],
  orderings: [
    {title: 'Issue date, newest', name: 'dateDesc', by: [{field: 'issueDate', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', issuer: 'issuer', date: 'issueDate'},
    prepare: ({title, issuer, date}) => ({title, subtitle: `${issuer} · ${date ?? ''}`}),
  },
})
