import {TagsIcon} from '@sanity/icons/Tags'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {iconOptions} from '../iconKeys'

export const skillCategory = defineType({
  name: 'skillCategory',
  title: 'Skill group',
  type: 'document',
  icon: TagsIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(40),
    }),
    defineField({
      name: 'blurb',
      title: 'Short description',
      type: 'string',
      validation: (rule) => rule.required().min(10).max(110),
    }),
    defineField({
      name: 'tone',
      title: 'Accent colour',
      type: 'string',
      options: {
        list: [
          {title: 'Violet (primary)', value: 'primary'},
          {title: 'Amber (accent)', value: 'accent'},
          {title: 'Cyan (tertiary)', value: 'tertiary'},
        ],
        layout: 'radio',
      },
      initialValue: 'primary',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'span',
      title: 'Card width',
      type: 'number',
      description: 'How many of the 3 columns the card spans on large screens.',
      options: {list: [{title: 'Narrow (1)', value: 1}, {title: 'Wide (2)', value: 2}, {title: 'Full width (3)', value: 3}], layout: 'radio'},
      initialValue: 1,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'focus',
      title: 'Current focus',
      type: 'boolean',
      description: 'Adds a "Focus" badge — use for what you are growing into.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower numbers appear first.',
      initialValue: 100,
      validation: (rule) => rule.required().integer().min(0).max(999),
    }),
    defineField({
      name: 'skills',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string', validation: (rule) => rule.required().min(1).max(30)}),
            defineField({
              name: 'icon',
              type: 'string',
              description: 'Pick the matching icon (or leave as Code for a generic one).',
              options: {list: [{title: 'Generic (code)', value: 'generic'}, ...iconOptions]},
              initialValue: 'generic',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'icon'}},
        }),
      ],
      validation: (rule) => rule.required().min(1).max(16),
    }),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', order: 'order', skills: 'skills'},
    prepare: ({title, order, skills}) => ({title, subtitle: `#${order} · ${skills?.length ?? 0} skills`}),
  },
})
