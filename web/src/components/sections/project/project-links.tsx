import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

import { buttonStyles } from '@/components/ui/button-styles'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

interface ProjectLinksProps {
  project: Project
  size?: 'md' | 'lg'
  className?: string
}

/** "Live site" and "Source" buttons — each only appears when its URL is set in the CMS. */
export function ProjectLinks({ project, size = 'md', className }: ProjectLinksProps) {
  if (!project.liveUrl && !project.sourceUrl) return null

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live site: ${project.title}`}
          className={buttonStyles({ variant: 'primary', size })}
        >
          Live site
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      )}
      {project.sourceUrl && (
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View source on GitHub: ${project.title}`}
          className={buttonStyles({ variant: project.liveUrl ? 'outline' : 'primary', size })}
        >
          <FaGithub className="size-4" aria-hidden />
          Source
        </a>
      )}
    </div>
  )
}
