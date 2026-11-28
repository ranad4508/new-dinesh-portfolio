import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { BrainCircuit, Cloud, Compass, GraduationCap, Layers, MapPin, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { useRef, type ComponentType } from 'react'

import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { TextGenerate } from '@/components/ui/text-generate'
import { CountUp } from '@/components/ui/count-up'
import { useContent } from '@/content/use-content'
import { toneStyles } from '@/lib/tones'
import type { AboutIcon } from '@/types'

type IconComponent = ComponentType<{ className?: string }>

const icons: Record<AboutIcon, IconComponent> = {
  layers: Layers,
  brain: BrainCircuit,
  cloud: Cloud,
  'map-pin': MapPin,
  graduation: GraduationCap,
  compass: Compass,
}

/** Tint per pillar, so the three cards read as a set. */
const pillarTones = ['primary', 'tertiary', 'accent'] as const

/** `next/image` that Motion can animate (parallax). */
const MotionImage = motion.create(Image)

function Portrait() {
  const { about, profile } = useContent()
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // The photo drifts slightly slower than the page — a subtle parallax.
  const y = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-7%', '7%'])

  return (
    <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div
        aria-hidden
        className="absolute -inset-3 -z-10 rounded-[2.25rem] bg-gradient-to-br from-accent/30 via-transparent to-primary/30 blur-2xl"
      />
      <div className="rounded-[2rem] bg-gradient-to-br from-accent/60 via-border to-primary/60 p-[1.5px] shadow-2xl shadow-primary/15">
        <div ref={ref} className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1.5px)] bg-surface">
          <MotionImage
            src={about.image.publicId}
            sizes="(min-width: 1024px) 460px, 90vw"
            alt={about.image.alt}
            width={about.image.width ?? 960}
            height={about.image.height ?? 1280}
            style={{ y, scale: 1.5, transformOrigin: '50% 58%' }}
            className="size-full object-cover object-[50%_50%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />

          <div className="glass absolute bottom-4 left-4 flex items-center gap-2 rounded-full py-2 pr-4 pl-3 text-sm">
            <MapPin className="size-4 text-accent" />
            {profile.location}
          </div>
        </div>
      </div>

      {/* Floating accent */}
      <div className="glass absolute -top-5 right-2 flex animate-float-slow items-center gap-2 rounded-2xl px-3.5 py-2.5 text-sm font-medium shadow-xl sm:-right-6">
        <Sparkles className="size-4 text-accent" />
        Always learning
      </div>
    </Reveal>
  )
}

export function About() {
  const { about, profile } = useContent()
  return (
    <section id="about" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-40 size-[26rem] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 size-[24rem] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="01 — About"
          title={
            <>
              Building at the edge of <span className="text-gradient">web, AI &amp; cloud</span>
            </>
          }
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Portrait />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <TextGenerate
              text={about.lead}
              className="font-display text-2xl leading-snug font-medium text-foreground sm:text-3xl"
            />
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.15 + i * 0.1}>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{paragraph}</p>
              </Reveal>
            ))}

            <dl className="mt-2 grid gap-3 sm:grid-cols-3">
              {about.facts.map((fact, i) => {
                const Icon = icons[fact.icon]
                return (
                  <Reveal key={fact.label} delay={0.2 + i * 0.08} y={20}>
                    <div className="glass h-full rounded-2xl p-4">
                      <dt className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                        <Icon className="size-3.5 text-accent" />
                        {fact.label}
                      </dt>
                      <dd className="mt-2 font-display text-base font-semibold">{fact.value}</dd>
                      {fact.detail && <dd className="mt-0.5 text-xs text-muted-foreground">{fact.detail}</dd>}
                    </div>
                  </Reveal>
                )
              })}
            </dl>

            {profile.stats.length > 0 && (
              <Reveal delay={0.3}>
                <dl className="grid grid-cols-3 gap-4 border-t border-border/60 pt-6">
                  {profile.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="font-display text-3xl font-bold sm:text-4xl">
                        <CountUp to={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                      </dd>
                      <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>
        </div>

        {/* What I do */}
        <div className="mt-24 sm:mt-28">
          <Reveal>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">What I do</h3>
          </Reveal>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {about.pillars.map((pillar, i) => {
              const Icon = icons[pillar.icon]
              const tone = toneStyles[pillarTones[i % pillarTones.length]!]
              return (
                <li key={pillar.title}>
                  <Reveal delay={i * 0.1} className="h-full">
                    <SpotlightCard className="h-full">
                      <div className="flex h-full flex-col gap-4 p-6 sm:p-7">
                        <span
                          className={`flex size-12 items-center justify-center rounded-2xl ring-1 ${tone.bg} ${tone.ring}`}
                        >
                          <Icon className={`size-6 ${tone.text}`} />
                        </span>
                        <h4 className="font-display text-xl font-semibold">{pillar.title}</h4>
                        <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
                        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                          {pillar.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded-full border border-border bg-background/50 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
