import type { Metadata } from 'next'

import { SiteShell } from '@/components/site-shell'
import { getSiteContent } from '@/content/get-site-content'
import { ContentProvider } from '@/content/use-content'
import { cloudinaryUrl } from '@/lib/cloudinary'

/** Regenerate the page at most once a minute (and instantly when `/api/revalidate` is called). */
export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSiteContent()
  const ogImage = cloudinaryUrl(profile.heroImage.publicId, {
    width: 1200,
    height: 630,
    crop: 'pad',
    background: '0a0816',
    format: 'jpg',
  })

  return {
    title: profile.seo.title,
    description: profile.seo.description,
    authors: [{ name: profile.name }],
    openGraph: {
      type: 'website',
      title: profile.seo.title,
      description: profile.seo.description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: profile.heroImage.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: profile.seo.title,
      description: profile.seo.description,
      images: [ogImage],
    },
  }
}

export default async function HomePage() {
  const content = await getSiteContent()

  return (
    <ContentProvider value={content}>
      <SiteShell />
    </ContentProvider>
  )
}
