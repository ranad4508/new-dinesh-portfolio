import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { FaGithub } from 'react-icons/fa6'

import { buttonStyles } from '@/components/ui/button-styles'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { useContent } from '@/content/use-content'
import { cn } from '@/lib/utils'
import type { Project, ProjectCategory } from '@/types'

import { ProjectCard } from './project/project-card'
import { ProjectModal } from './project/project-modal'

/** Cards shown before "Show all". */
const INITIAL_COUNT = 6


type ProjectFilter = 'all' | ProjectCategory

const filterLabels: Record<ProjectFilter, string> = { all: 'All', web: 'Web', ai: 'AI', mobile: 'Mobile' }
/** Display order of the category filters (only those with at least one project are shown). */
const categoryOrder: readonly ProjectCategory[] = ['web', 'ai', 'mobile']

const matches = (project: Project, filter: ProjectFilter): boolean =>
  filter === 'all' || project.categories.includes(filter)

export function Projects() {
  const { profile, projects } = useContent()
  const githubUrl = profile.socials.find((s) => s.icon === 'github')?.href
  const [filter, setFilter] = useState<ProjectFilter>('all')
  const [expanded, setExpanded] = useState(false)
  const [selected, setSelected] = useState<Project | null>(null)

  // Filter chips come from the data: "All" plus each category that at least one project uses.
  const filters = useMemo(() => {
    const used = categoryOrder.filter((category) => projects.some((p) => p.categories.includes(category)))
    return ['all' as const, ...used].map((id) => ({
      id,
      label: filterLabels[id],
      count: projects.filter((p) => matches(p, id)).length,
    }))
  }, [projects])

  const filtered = useMemo(() => projects.filter((p) => matches(p, filter)), [projects, filter])
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT)
  const hiddenCount = filtered.length - visible.length
  const canToggle = filtered.length > INITIAL_COUNT

  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-40 -right-40 size-[28rem] rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute bottom-20 -left-40 size-[26rem] rounded-full bg-accent/10 blur-[130px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="04 — Projects"
          title={
            <>
              Things I&apos;ve <span className="text-gradient">built &amp; shipped</span>
            </>
          }
          description="From PHP storefronts to AI-assisted products — a selection of projects across web, mobile and AI."
        />

        {/* Filters */}
        <Reveal className="mt-10">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map(({ id, label, count }) => {
              const active = filter === id
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(id)}
                  className={cn(
                    'relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary-strong shadow-lg shadow-primary-strong/30"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  {!active && <span aria-hidden className="absolute inset-0 -z-10 rounded-full border border-border" />}
                  {label}
                  <span
                    className={cn(
                      'font-mono text-[11px] tabular-nums',
                      active ? 'text-primary-foreground/80' : 'text-muted-foreground/70',
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.ul layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Footer actions */}
        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {canToggle && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((e) => !e)}
              className={buttonStyles({ variant: 'outline' })}
            >
              {expanded ? 'Show fewer' : `Show ${hiddenCount} more`}
              <ChevronDown
                className={cn('size-4 transition-transform duration-300', expanded && 'rotate-180')}
                aria-hidden
              />
            </button>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: 'ghost' })}>
              <FaGithub className="size-4" aria-hidden />
              More on GitHub
            </a>
          )}
        </div>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
