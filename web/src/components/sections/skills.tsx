import { motion, type Variants } from 'motion/react'

import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { useContent } from '@/content/use-content'
import { getIcon } from '@/lib/icon-registry'
import { cn, ease } from '@/lib/utils'
import { toneStyles } from '@/lib/tones'
import type { SkillCategory } from '@/types'

/** Static strings so Tailwind can detect every class. */
const spanClasses: Record<SkillCategory['span'], string> = {
  1: '',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
}

const chipList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
}

const chip: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: ease.out } },
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const tone = toneStyles[category.tone]

  return (
    <li className={cn('list-none', spanClasses[category.span])}>
      <Reveal delay={(index % 3) * 0.08} className="h-full">
        <SpotlightCard className="h-full">
          <div className="flex h-full flex-col gap-5 p-6 sm:p-7">
            <header className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold">{category.title}</h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {category.blurb}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-2">
                {category.focus && (
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase ring-1',
                      tone.bg,
                      tone.text,
                      tone.ring,
                    )}
                  >
                    Focus
                  </span>
                )}
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {String(category.skills.length).padStart(2, '0')}
                </span>
              </div>
            </header>

            <motion.ul
              variants={chipList}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              className="mt-auto flex flex-wrap gap-2"
            >
              {category.skills.map(({ name, icon }) => {
                const Icon = getIcon(icon)
                return (
                <motion.li
                  key={name}
                  variants={chip}
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={cn(
                    'flex items-center gap-2 rounded-xl border border-border bg-background/50 px-3 py-2 text-sm text-foreground/90 transition-colors',
                    tone.hoverBorder,
                  )}
                >
                  <Icon className={cn('size-4 shrink-0', tone.text)} />
                  {name}
                </motion.li>
                )
              })}
            </motion.ul>
          </div>
        </SpotlightCard>
      </Reveal>
    </li>
  )
}

export function Skills() {
  const { skillCategories } = useContent()
  return (
    <section id="skills" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/3 -right-40 size-[26rem] rounded-full bg-tertiary/10 blur-[130px]" />
        <div className="absolute -bottom-20 -left-40 size-[24rem] rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="02 — Skills"
          title={
            <>
              A toolkit built for <span className="text-gradient">the full stack</span>
            </>
          }
          description="From pixel to production: the technologies I reach for across the web, AI and cloud."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <SkillCard key={category.id} category={category} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
