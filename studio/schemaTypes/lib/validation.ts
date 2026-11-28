import {defineArrayMember, defineField, type StringRule, type UrlRule} from 'sanity'

/** http(s) only — blocks `javascript:` and other unsafe schemes in links. */
export const httpUrl = (rule: UrlRule) =>
  rule.uri({scheme: ['http', 'https']}).error('Enter a full link starting with https://')

export const githubUrl = (rule: StringRule) =>
  rule
    .regex(/^https:\/\/github\.com\/[\w.-]+\/[\w./%-]+$/, {name: 'github url'})
    .error('Use a GitHub repository link, e.g. https://github.com/username/repo')

export const currentYear = new Date().getFullYear()

interface StringArrayOptions {
  name: string
  title: string
  description?: string
  /** Minimum number of items. */
  min?: number
  /** Maximum number of items. */
  max: number
  /** Minimum characters per item (default 1). */
  itemMin?: number
  /** Maximum characters per item. */
  itemMax: number
  /** Edit items as multi-line text instead of single-line strings. */
  multiline?: boolean
  /** Offer a fixed list of choices instead of free text. */
  options?: readonly {title: string; value: string}[]
}

/** A validated list of short strings — tags, bullet points, paragraphs. */
export function stringArrayField(opts: StringArrayOptions) {
  return defineField({
    name: opts.name,
    title: opts.title,
    description: opts.description,
    type: 'array',
    of: [
      defineArrayMember(
        opts.multiline
          ? {type: 'text', rows: 3, validation: (rule) => rule.required().min(opts.itemMin ?? 1).max(opts.itemMax)}
          : {
              type: 'string',
              options: opts.options ? {list: [...opts.options]} : undefined,
              validation: (rule) => rule.required().min(opts.itemMin ?? 1).max(opts.itemMax),
            },
      ),
    ],
    validation: (rule) => {
      let r = rule.max(opts.max).unique()
      if (opts.min) r = r.min(opts.min)
      return r
    },
  })
}
