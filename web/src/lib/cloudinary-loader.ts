import type { ImageLoaderProps } from 'next/image'

/**
 * Custom `next/image` loader: Next works out the responsive widths, Cloudinary does the resizing
 * and picks WebP/AVIF per browser. `src` is the Cloudinary public_id
 * (e.g. `dinesh-portfolio-new/projects/emall`), so images never touch Next's own optimiser.
 *
 * Must read `process.env.NEXT_PUBLIC_*` literally — Next only inlines it for the browser that way.
 */
export default function cloudinaryLoader({ src, width }: ImageLoaderProps): string {
  return `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,c_limit,w_${width}/${src}`
}
