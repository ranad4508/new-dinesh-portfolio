import Image, { type ImageProps } from 'next/image'

import type { CloudinaryImage } from '@/types'

interface CloudImageProps extends Omit<ImageProps, 'src' | 'alt' | 'width' | 'height' | 'priority' | 'preload'> {
  image: CloudinaryImage
  /** Hint for how wide the image renders, so the browser picks the right size from the generated `srcset`. */
  sizes?: string
  /** Above-the-fold image: preloaded and fetched at high priority. */
  preload?: boolean
}

/**
 * `next/image` for Cloudinary assets. Next generates a responsive `srcset`; the custom loader
 * (`src/lib/cloudinary-loader.ts`) turns each width into a Cloudinary URL with automatic format
 * and quality. Intrinsic width/height from the CMS keep the layout from shifting while loading.
 */
export function CloudImage({ image, sizes = '100vw', preload = false, ...rest }: CloudImageProps) {
  return (
    <Image
      src={image.publicId}
      alt={image.alt}
      width={image.width ?? 1200}
      height={image.height ?? 800}
      sizes={sizes}
      preload={preload}
      {...rest}
    />
  )
}
