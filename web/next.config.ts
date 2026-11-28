import path from 'node:path'

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets the dev server's hot reload work when the site is opened via 127.0.0.1 instead of localhost.
  allowedDevOrigins: ['127.0.0.1'],
  images: {
    // Images are optimised by Cloudinary itself (see src/lib/cloudinary-loader.ts), not by Next.
    loader: 'custom',
    loaderFile: './src/lib/cloudinary-loader.ts',
  },
  // The repo is a monorepo (web + studio + scripts): tell Turbopack where the app root is.
  turbopack: { root: path.join(import.meta.dirname) },
}

export default nextConfig
