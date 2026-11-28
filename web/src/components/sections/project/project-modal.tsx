import { useId } from 'react'

import { Modal } from '@/components/ui/modal'
import type { Project } from '@/types'

import { ProjectCover } from './project-cover'
import { ProjectLinks } from './project-links'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

/** Details dialog for a single project. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const titleId = useId()

  return (
    <Modal open={project !== null} onClose={onClose} labelledBy={titleId} closeLabel="Close project details">
      {project && (
        <div className="overflow-y-auto">
          <div className="relative h-[32svh] w-full overflow-hidden border-b border-border bg-muted sm:h-[40svh]">
            <ProjectCover project={project} fit="contain" />
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <header>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                {project.year} · {project.categories.join(' · ')}
              </p>
              <h3 id={titleId} className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                {project.title}
              </h3>
              {project.tagline && <p className="mt-1 text-muted-foreground">{project.tagline}</p>}
            </header>

            <p className="leading-relaxed text-foreground/85">{project.details}</p>

            <div>
              <h4 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Built with</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <ProjectLinks project={project} size="lg" />
          </div>
        </div>
      )}
    </Modal>
  )
}
