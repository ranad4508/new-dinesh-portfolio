import type { MetadataRoute } from 'next'

/** A single-page site: one URL. Empty until NEXT_PUBLIC_SITE_URL is set, so it never advertises a wrong address. */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL
  return site ? [{ url: site, changeFrequency: 'monthly', priority: 1 }] : []
}
