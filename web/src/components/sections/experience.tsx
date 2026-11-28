import { CalendarDays, Check, Clock, GraduationCap, MapPin } from 'lucide-react'

import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { Timeline, TimelineItem } from '@/components/ui/timeline'
import { CloudImage } from '@/components/ui/cloud-image'
import { useContent } from '@/content/use-content'
import { formatDuration, formatPeriod } from '@/lib/dates'
import { cn } from '@/lib/utils'
import type { EducationItem, ExperienceItem, Logo } from '@/types'

/**
 * Logos are dark on transparent, so they sit on a light tile to stay legible in both themes.
 */
function LogoTile({ logo, className }: { logo: Logo; className?: string }) {
  return (
    <span
      className={cn(
        'flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5',
        logo.fit === 'cover' && 'p-0',
        className,
      )}
    >
      <CloudImage
        image={logo}
        sizes="64px"
        className={cn('size-full', logo.fit === 'cover' ? 'object-cover' : 'object-contain')}
      />
    </span>
  )
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <Reveal>
      <SpotlightCard>
        <article className="p-5 sm:p-8">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <LogoTile logo={item.logo} />
              <div>
                <h3 className="font-display text-xl font-semibold sm:text-2xl">{item.role}</h3>
                <p className="mt-0.5 font-medium text-primary">{item.company}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
              <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs">
                <CalendarDays className="size-3.5 text-accent" aria-hidden />
                {formatPeriod(item.startDate, item.endDate)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
                <Clock className="size-3.5" aria-hidden />
                {formatDuration(item.startDate, item.endDate)}
              </span>
            </div>
          </header>

          <div className="mt-6">
            <BulletList items={item.bullets} />
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {item.tech.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>
        </article>
      </SpotlightCard>
    </Reveal>
  )
}

function EducationCard({ item, index }: { item: EducationItem; index: number }) {
  return (
    <li>
      <Reveal delay={index * 0.1} className="h-full">
        <SpotlightCard className="h-full">
          <article className="flex h-full flex-col gap-5 p-6">
            <header className="flex items-start justify-between gap-3">
              <LogoTile logo={item.logo} />
              <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs">
                <CalendarDays className="size-3.5 text-accent" aria-hidden />
                {item.startYear} – {item.endYear}
              </span>
            </header>

            <div>
              <h4 className="font-display text-lg leading-snug font-semibold">{item.degree}</h4>
              <p className="mt-1 text-sm font-medium text-primary">{item.institution}</p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden />
                {item.location}
              </p>
            </div>

            <div className="mt-auto border-t border-border pt-4">
              <BulletList items={item.highlights} />
            </div>
          </article>
        </SpotlightCard>
      </Reveal>
    </li>
  )
}

export function Experience() {
  const { experience, education } = useContent()
  return (
    <section id="experience" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 -left-40 size-[26rem] rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-1/4 size-[26rem] rounded-full bg-primary/10 blur-[130px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="03 — Experience"
          title={
            <>
              Where I&apos;ve <span className="text-gradient">worked &amp; learned</span>
            </>
          }
          description="Shipping frontend work in professional teams, backed by a computer applications degree."
        />

        <Timeline className="mt-14 max-w-5xl">
          {experience.map((item) => (
            <TimelineItem key={item.id}>
              <ExperienceCard item={item} />
            </TimelineItem>
          ))}
        </Timeline>

        <div className="mt-24 sm:mt-28">
          <Reveal className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/25">
              <GraduationCap className="size-5 text-primary" aria-hidden />
            </span>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">Education</h3>
          </Reveal>

          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {education.map((item, i) => (
              <EducationCard key={item.id} item={item} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
