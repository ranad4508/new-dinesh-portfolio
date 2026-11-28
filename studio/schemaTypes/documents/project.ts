import {RocketIcon} from '@sanity/icons/Rocket'
import {defineField, defineType} from 'sanity'

import {currentYear, githubUrl, httpUrl, stringArrayField} from '../lib/validation'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: 'tagline',
      type: 'string',
      description: 'Short descriptor under the title, e.g. "AI-powered resume platform".',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Featured projects are listed first and get a badge.',
      initialValue: false,
    }),
    defineField({
      name: 'year',
      type: 'number',
      initialValue: currentYear,
      validation: (rule) => rule.required().integer().min(2015).max(currentYear + 1),
    }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Web', value: 'web'},
          {title: 'Mobile', value: 'mobile'},
          {title: 'AI', value: 'ai'},
        ],
        layout: 'grid',
      },
      validation: (rule) => rule.required().min(1).max(3).unique(),
    }),
    defineField({
      name: 'summary',
      title: 'Card summary',
      type: 'text',
      rows: 2,
      description: 'One sentence shown on the project card.',
      validation: (rule) => rule.required().min(20).max(140),
    }),
    defineField({
      name: 'details',
      title: 'Full description',
      type: 'text',
      rows: 5,
      description: 'Shown in the details popup — what it does and what you built.',
      validation: (rule) => rule.required().min(40).max(600),
    }),
    defineField({
      name: 'image',
      title: 'Screenshot',
      type: 'cloudImage',
      description: 'A screenshot or cover image (landscape works best).',
      validation: (rule) => rule.required(),
    }),
    stringArrayField({name: 'tech', title: 'Tech stack', min: 1, max: 8, itemMax: 24}),
    defineField({
      name: 'liveUrl',
      title: 'Live site',
      type: 'url',
      description: 'Only add this if the site is actually online.',
      validation: (rule) => httpUrl(rule),
    }),
    defineField({
      name: 'sourceUrl',
      title: 'Source code',
      type: 'string',
      description: 'GitHub repository link (leave empty if the code is private).',
      validation: (rule) => githubUrl(rule),
    }),
  ],
  // At least one way for visitors to see the project.
  validation: (rule) =>
    rule.custom((doc) =>
      doc && !doc.liveUrl && !doc.sourceUrl
        ? 'Add a live site link, a source code link, or both.'
        : true,
    ),
  orderings: [
    {title: 'Year, newest', name: 'yearDesc', by: [{field: 'year', direction: 'desc'}]},
    {title: 'Title', name: 'titleAsc', by: [{field: 'title', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', year: 'year', featured: 'featured', media: 'image.asset.secure_url'},
    prepare: ({title, year, featured}) => ({title, subtitle: `${year}${featured ? ' · ★ featured' : ''}`}),
  },
})
