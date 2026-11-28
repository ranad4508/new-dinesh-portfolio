import { motion } from 'motion/react'
import { Star } from 'lucide-react'

import { SpotlightCard } from '@/components/ui/spotlight-card'
import { cn, ease } from '@/lib/utils'
import type { Project } from '@/types'

import { ProjectCover } from './project-cover'
import { ProjectLinks } from './project-links'

const categoryLabel = { web: 'Web', mobile: 'Mobile', ai: 'AI' } as const
const MAX_TAGS = 4

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const extra = project.tech.length - MAX_TAGS

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: ease.out }}
      className="list-none"
    >
      <SpotlightCard className="h-full">
        <article className="group/card flex h-full flex-col">
          <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
            <div className="size-full transition-transform duration-700 ease-out group-hover/card:scale-105">
              <ProjectCover project={project} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface/70 via-transparent to-transparent" />

            <div className="absolute top-3 left-3 flex gap-2">
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-accent-foreground uppercase">
                  <Star className="size-3 fill-current" aria-hidden />
                  Featured
                </span>
              )}
            </div>
            <span className="glass absolute top-3 right-3 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase">
              {project.categories.map((c) => categoryLabel[c]).join(' · ')}
            </span>
          </div>

          <div className="relative flex flex-1 flex-col gap-4 p-5 sm:p-6">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-xl leading-snug font-semibold">
                  {/* Stretched button: the whole card opens the details, links stay clickable above it. */}
                  <button
                    type="button"
                    onClick={() => onOpen(project)}
                    className="text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-offset-8"
                  >
                    {project.title}
                  </button>
                </h3>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">{project.year}</span>
              </div>
              {project.tagline && (
                <p className="mt-1 font-mono text-xs tracking-wide text-accent">{project.tagline}</p>
              )}
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

            <ul className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, MAX_TAGS).map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
              {extra > 0 && (
                <li className="rounded-full px-2 py-1 font-mono text-[11px] text-muted-foreground/70">
                  +{extra}
                </li>
              )}
            </ul>

            <ProjectLinks project={project} size="md" className={cn('relative z-[2] mt-auto pt-2')} />
          </div>
        </article>
      </SpotlightCard>
    </motion.li>
  )
}
