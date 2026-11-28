import {defineField, defineType} from 'sanity'

/**
 * An image hosted on Cloudinary, plus mandatory alt text. Every image on the site uses this type,
 * so images always come from Cloudinary and always have an accessible description.
 */
export const cloudImage = defineType({
  name: 'cloudImage',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'asset',
      title: 'Image (Cloudinary)',
      type: 'cloudinary.asset',
      description: 'Pick or upload an image with the Cloudinary media library.',
      validation: (rule) => rule.required().error('Choose an image from Cloudinary.'),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the image in a short sentence — used by screen readers and search engines.',
      validation: (rule) =>
        rule
          .required()
          .min(5)
          .error('Alt text is required (at least 5 characters).')
          .max(140)
          .warning('Keep alt text under 140 characters.'),
    }),
  ],
  preview: {
    select: {title: 'alt', url: 'asset.secure_url'},
    prepare: ({title, url}) => ({title: title ?? 'Image', subtitle: url}),
  },
})
