import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {iconOptions} from '../iconKeys'
import {httpUrl, stringArrayField} from '../lib/validation'

/** Singleton: your identity, hero section, contact details, social links and SEO. */
export const profile = defineType({
  name: 'profile',
  title: 'Profile & Hero',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'identity', title: 'Identity', default: true},
    {name: 'hero', title: 'Hero'},
    {name: 'contact', title: 'Contact & links'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // ---- Identity ----
    defineField({
      name: 'name',
      title: 'Full name',
      type: 'string',
      group: 'identity',
      validation: (rule) => rule.required().min(2).max(80),
    }),
    defineField({
      name: 'initials',
      title: 'Initials',
      type: 'string',
      group: 'identity',
      description: 'Shown in the logo badge (1–3 capital letters).',
      validation: (rule) =>
        rule
          .required()
          .regex(/^[A-Z]{1,3}$/, {name: 'initials'})
          .error('Use 1–3 capital letters, e.g. DR'),
    }),
    defineField({
      name: 'tagline',
      title: 'Footer tagline',
      type: 'string',
      group: 'identity',
      validation: (rule) => rule.required().min(20).max(160),
    }),
    defineField({
      name: 'stats',
      title: 'Highlight numbers',
      type: 'array',
      group: 'identity',
      description: 'Shown as animated counters in the About section (up to 3).',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required().max(40)}),
            defineField({
              name: 'value',
              type: 'number',
              validation: (rule) => rule.required().min(0).max(100000),
            }),
            defineField({
              name: 'suffix',
              type: 'string',
              description: 'Optional, e.g. "+"',
              validation: (rule) => rule.max(3),
            }),
            defineField({
              name: 'decimals',
              type: 'number',
              description: 'Decimal places to show (0–2).',
              initialValue: 0,
              validation: (rule) => rule.integer().min(0).max(2),
            }),
          ],
          preview: {select: {title: 'label', value: 'value', suffix: 'suffix'}, prepare: ({title, value, suffix}) => ({title, subtitle: `${value}${suffix ?? ''}`})},
        }),
      ],
      validation: (rule) => rule.max(3),
    }),

    // ---- Hero ----
    defineField({
      name: 'heroImage',
      title: 'Hero portrait',
      type: 'cloudImage',
      group: 'hero',
      description:
        'A transparent PNG cutout of you (background removed). It is layered in front of your name.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroLeftWord',
      title: 'Left word',
      type: 'string',
      group: 'hero',
      description: 'Large word to the left of the portrait, e.g. FULL STACK.',
      validation: (rule) => rule.required().min(2).max(20),
    }),
    defineField({
      name: 'heroRightWord',
      title: 'Right word',
      type: 'string',
      group: 'hero',
      description: 'Large word to the right of the portrait, e.g. DEVELOPER.',
      validation: (rule) => rule.required().min(2).max(20),
    }),
    defineField({
      name: 'headline',
      title: 'Intro paragraph',
      type: 'text',
      rows: 3,
      group: 'hero',
      description: 'The short intro under your name.',
      validation: (rule) => rule.required().min(30).max(240),
    }),
    defineField({
      name: 'availability',
      title: 'Availability badge',
      type: 'object',
      group: 'hero',
      options: {columns: 2},
      fields: [
        defineField({name: 'open', title: 'Show as available', type: 'boolean', initialValue: true}),
        defineField({
          name: 'label',
          title: 'Label',
          type: 'string',
          initialValue: 'Available for new opportunities',
          validation: (rule) => rule.required().max(50),
        }),
      ],
    }),
    stringArrayField({
      name: 'marqueeTech',
      title: 'Tech strip',
      description: 'Technologies scrolling along the bottom of the hero.',
      min: 4,
      max: 16,
      itemMax: 30,
      options: iconOptions,
    }),

    // ---- Contact & links ----
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'contact',
      validation: (rule) =>
        rule
          .required()
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, {name: 'email'})
          .error('Enter a valid email address.'),
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      group: 'contact',
      validation: (rule) =>
        rule
          .required()
          .regex(/^\+?[\d\s().-]{7,20}$/, {name: 'phone'})
          .error('Enter a valid phone number, e.g. +977 9800000000'),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      group: 'contact',
      validation: (rule) => rule.required().min(2).max(60),
    }),
    defineField({
      name: 'resumeUrl',
      title: 'Resume link',
      type: 'url',
      group: 'contact',
      description: 'Public link to your resume (e.g. Google Drive share link).',
      validation: (rule) => httpUrl(rule.required()),
    }),
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'array',
      group: 'contact',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string', validation: (rule) => rule.required().max(30)}),
            defineField({
              name: 'icon',
              type: 'string',
              options: {
                list: [
                  {title: 'GitHub', value: 'github'},
                  {title: 'LinkedIn', value: 'linkedin'},
                  {title: 'Email', value: 'mail'},
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              type: 'url',
              description: 'https:// link, or mailto: for email.',
              validation: (rule) => rule.required().uri({scheme: ['http', 'https', 'mailto']}),
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        }),
      ],
      validation: (rule) => rule.required().min(1).max(5),
    }),

    // ---- SEO ----
    defineField({
      name: 'seo',
      title: 'Search & sharing',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({
          name: 'title',
          title: 'Page title',
          type: 'string',
          validation: (rule) => rule.required().min(10).max(70),
        }),
        defineField({
          name: 'description',
          title: 'Meta description',
          type: 'text',
          rows: 3,
          validation: (rule) =>
            rule.required().min(50).warning('Aim for 50–160 characters.').max(160).warning('Aim for 50–160 characters.'),
        }),
      ],
    }),
  ],
  preview: {select: {title: 'name', subtitle: 'location'}},
})
