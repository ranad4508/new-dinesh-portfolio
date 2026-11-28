import 'server-only'

import { cache } from 'react'

import type { SiteContent } from '@/types'

import { SITE_QUERY } from './queries'

const projectId = process.env.SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET ?? 'production'
/** Overridable so tests can point the server at a local stand-in for Sanity. */
const apiBase = process.env.SANITY_API_BASE ?? `https://${projectId}.apicdn.sanity.io`

/** Pinned API version — queries behave the same regardless of future API changes. */
const API_VERSION = 'v2025-01-01'

/** Revalidation tag. `/api/revalidate` flushes it so Sanity edits can go live instantly. */
export const SANITY_TAG = 'sanity'

/** GROQ returns `null` for missing optional fields; the app's types use `undefined`. */
function stripNulls<T>(value: T): T {
  if (Array.isArray(value)) return value.map(stripNulls) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, v]) => v !== null)
        .map(([k, v]) => [k, stripNulls(v)]),
    ) as T
  }
  return value
}

/** The singleton documents must exist, otherwise the dataset hasn't been filled in yet. */
function isSiteContent(value: unknown): value is SiteContent {
  const v = value as Partial<SiteContent> | null
  return Boolean(v?.profile && v.about && Array.isArray(v.projects))
}

/**
 * Fetches the whole site from Sanity in one request — on the server, so there is no CORS and no
 * browser round-trip. Results are cached and refreshed every minute (or instantly via the
 * `sanity` tag). `cache()` dedupes the call between `generateMetadata` and the page.
 *
 * If a refresh fails while the site is live, Next keeps serving the last good page.
 */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  if (!process.env.SANITY_API_BASE && !projectId) {
    throw new Error('Missing SANITY_PROJECT_ID — copy web/.env.example to web/.env.local.')
  }

  const url = `${apiBase}/${API_VERSION}/data/query/${dataset}?query=${encodeURIComponent(SITE_QUERY)}&perspective=published`
  const response = await fetch(url, { next: { revalidate: 60, tags: [SANITY_TAG] } })

  if (!response.ok) {
    throw new Error(`Sanity responded with ${response.status} while loading the site content.`)
  }

  const { result } = (await response.json()) as { result: unknown }
  const data = stripNulls(result)
  if (!isSiteContent(data)) {
    throw new Error(
      'The Sanity dataset has no Profile / About document yet — import the seed content (see README) and publish it.',
    )
  }
  return data
})
