import { timingSafeEqual } from 'node:crypto'

import { revalidateTag } from 'next/cache'

import { SANITY_TAG } from '@/content/get-site-content'

/**
 * Optional: lets a Sanity webhook publish edits instantly instead of waiting for the 60-second refresh.
 *
 *   POST /api/revalidate      header:  x-revalidate-secret: <REVALIDATE_SECRET>
 *
 * Disabled (503) unless REVALIDATE_SECRET is set.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) return Response.json({ error: 'Revalidation is not configured.' }, { status: 503 })

  const given = Buffer.from(request.headers.get('x-revalidate-secret') ?? '')
  const expected = Buffer.from(secret)
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return Response.json({ error: 'Invalid secret.' }, { status: 401 })
  }

  revalidateTag(SANITY_TAG, 'max')
  return Response.json({ revalidated: true, at: new Date().toISOString() })
}
