interface TransformOptions {
  width?: number
  height?: number
  /** `limit` never upscales; `fill` crops to the exact box; `pad` letterboxes. */
  crop?: 'limit' | 'fill' | 'fit' | 'pad'
  quality?: 'auto' | number
  /** `auto` lets Cloudinary pick WebP/AVIF per browser. */
  format?: 'auto' | 'png' | 'jpg' | 'webp'
  /** Background colour (hex without #) — fills transparent areas and `pad` letterboxing. */
  background?: string
}

/**
 * Builds a Cloudinary delivery URL for places that need a plain URL (links, metadata).
 * `<img>`-style rendering goes through `next/image` + `cloudinary-loader.ts` instead.
 */
export function cloudinaryUrl(publicId: string, options: TransformOptions = {}): string {
  const { width, height, crop = 'limit', quality = 'auto', format = 'auto', background } = options
  const parts = [`f_${format}`, `q_${quality}`]
  if (background) parts.push(`b_rgb:${background}`)
  if (width) parts.push(`w_${width}`)
  if (height) parts.push(`h_${height}`)
  if (width || height) parts.push(`c_${crop}`)
  return `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload/${parts.join(',')}/${publicId}`
}
