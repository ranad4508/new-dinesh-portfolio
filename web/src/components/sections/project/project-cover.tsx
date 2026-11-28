import { CloudImage } from '@/components/ui/cloud-image'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectCoverProps {
  project: Project
  /** `cover` fills the frame (cards); `contain` shows the whole screenshot (detail modal). */
  fit?: 'cover' | 'contain'
  /** `sizes` hint for the responsive image. */
  sizes?: string
  className?: string
}

/**
 * The project's screenshot, served from Cloudinary. Screenshots are top-aligned in cards because
 * the interesting part of a web page is its header.
 */
export function ProjectCover({
  project,
  fit = 'cover',
  sizes = '(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw',
  className,
}: ProjectCoverProps) {
  return (
    <CloudImage
      image={project.image}
      sizes={sizes}
      className={cn('size-full', fit === 'cover' ? 'object-cover object-top' : 'object-contain', className)}
    />
  )
}
