import path from 'node:path'

import type { NextConfig } from 'next'

/** The Sanity Studio is a standalone app hosted by Sanity — these paths just forward to it. */
const STUDIO_URL = 'https://dinesh-portfolio.sanity.studio'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets the dev server's hot reload work when the site is opened via 127.0.0.1 instead of localhost.
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    // Images are optimised by Cloudinary itself (see src/lib/cloudinary-loader.ts), not by Next.
    loader: 'custom',
    loaderFile: './src/lib/cloudinary-loader.ts',
  },
  async redirects() {
    // `:path*` also matches zero segments, so one rule per prefix covers `/studio` and `/studio/structure/project`.
    // Temporary (307) on purpose: the Studio's address may change later (e.g. to a subdomain).
    return ['/studio', '/sanity'].map((prefix) => ({
      source: `${prefix}/:path*`,
      destination: `${STUDIO_URL}/:path*`,
      permanent: false,
    }))
  },
  // The repo is a monorepo (web + studio + scripts): tell Turbopack where the app root is.
  turbopack: { root: path.join(import.meta.dirname) },
}

export default nextConfig
