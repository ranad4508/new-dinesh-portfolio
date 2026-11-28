import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useEffect } from 'react'

import { CloudImage } from '@/components/ui/cloud-image'
import { Marquee } from '@/components/ui/marquee'
import { useContent } from '@/content/use-content'
import { getIcon, getIconLabel } from '@/lib/icon-registry'
import { cn, ease } from '@/lib/utils'

interface HeroProps {
  /** Starts the entrance choreography once the preloader has left. */
  ready: boolean
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: ease.out } },
}

const infoStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } },
}

/**
 * Pointer parallax: returns spring-smoothed x/y offsets (px) that follow the cursor at a given depth.
 * Disabled for touch devices and users who prefer reduced motion.
 */
function useParallax() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 60, damping: 18 })
  const y = useSpring(py, { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5)
      py.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, px, py])

  return { x, y }
}

export function Hero({ ready }: HeroProps) {
  const { profile } = useContent()
  const { x, y } = useParallax()

  // Layers move by different amounts, which is what makes the stack read as depth.
  const nameX = useTransform(x, [-0.5, 0.5], [14, -14])
  const wordsX = useTransform(x, [-0.5, 0.5], [26, -26])
  const portraitX = useTransform(x, [-0.5, 0.5], [-10, 10])
  const portraitY = useTransform(y, [-0.5, 0.5], [-4, 4])
  const arcX = useTransform(x, [-0.5, 0.5], [-30, 30])

  const [firstName, ...rest] = profile.name.trim().split(/\s+/)
  const lastName = rest.at(-1) ?? ''
  const animate = ready ? 'show' : 'hidden'

  return (
    <section id="home" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* ---------- Backdrop: dot texture + glowing arc ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1.2px)] [background-size:5px_5px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_30%,transparent_100%)]" />
        <motion.div style={{ x: arcX }} className="absolute -right-[22vw] -bottom-[34vw] size-[88vw] md:-right-[12vw]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 1.6, ease: ease.out, delay: 0.2 }}
            className="size-full rounded-full border border-accent/40 bg-gradient-to-tr from-transparent via-transparent to-accent/10 shadow-[inset_0_0_140px_color-mix(in_oklab,var(--accent)_28%,transparent),0_0_180px_color-mix(in_oklab,var(--accent)_20%,transparent)]"
          />
        </motion.div>
        <div className="absolute -top-40 -left-40 size-[30rem] rounded-full bg-primary/15 blur-[130px]" />
      </div>

      {/* ---------- Stage: name, flanking words, portrait ---------- */}
      <div className="relative z-10 h-[68svh] min-h-[28rem] md:absolute md:inset-0 md:h-auto md:min-h-0">
        {/* Giant name — sits BEHIND the portrait */}
        <motion.h1
          style={{ x: nameX }}
          className="absolute inset-x-0 top-[15%] flex flex-col items-center text-center font-wide text-[17vw] leading-[0.95] font-light tracking-tight text-foreground uppercase md:top-[16%] md:flex-row md:justify-center md:gap-[0.3em] md:text-[10.4vw]"
        >
          <span className="sr-only">{profile.name}</span>
          {[firstName, lastName].map((word, w) => (
            <span key={word} aria-hidden className="flex">
              {word?.split('').map((char, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  className="inline-block"
                  initial={{ opacity: 0, y: '30%', filter: 'blur(14px)' }}
                  animate={ready ? { opacity: 1, y: '0%', filter: 'blur(0px)' } : undefined}
                  transition={{ delay: 0.1 + (w * 6 + i) * 0.05, duration: 0.9, ease: ease.out }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* Flanking words — also behind the portrait, tucked at the shoulders */}
        <motion.div
          style={{ x: wordsX }}
          aria-hidden
          className="absolute inset-x-0 top-[50%] flex items-center justify-between px-[4vw] font-wide text-[3.1vw] leading-none font-light tracking-wide text-foreground/45 uppercase md:top-[40%] md:px-[5vw] md:text-[3.6vw]"
        >
          <motion.span
            initial={{ opacity: 0, x: -60 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ delay: 0.7, duration: 1, ease: ease.out }}
          >
            {profile.heroLeftWord}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 60 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ delay: 0.7, duration: 1, ease: ease.out }}
          >
            {profile.heroRightWord}
          </motion.span>
        </motion.div>

        {/* Portrait — transparent cutout, in FRONT of the name */}
        <motion.div
          style={{ x: portraitX, y: portraitY }}
          className="absolute inset-x-0 top-[41%] bottom-0 flex justify-center overflow-hidden md:top-[27%]"
        >
          <motion.div
            initial={{ opacity: 0, y: 90 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.35, duration: 1.2, ease: ease.out }}
            className="w-[78vw] max-w-[34rem] md:w-[min(44vw,40rem)] md:max-w-none"
          >
            <CloudImage
              image={profile.heroImage}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 44vw, 78vw"
              className="h-auto w-full select-none drop-shadow-[0_30px_60px_rgb(0_0_0/0.35)]"
              draggable={false}
            />
          </motion.div>
        </motion.div>

        {/* Fade the portrait into the page at the bottom */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[38%] bg-gradient-to-t from-background via-background/70 to-transparent"
        />
      </div>

      {/* ---------- Intro block ---------- */}
      <motion.div
        variants={infoStagger}
        initial="hidden"
        animate={animate}
        className="relative z-30 -mt-24 flex flex-col items-start gap-5 px-5 sm:px-8 md:absolute md:bottom-36 md:left-[4vw] md:mt-0 md:max-w-[19rem] md:px-0 lg:max-w-sm"
      >
        <motion.p
          variants={fadeUp}
          className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-3 text-xs font-medium sm:text-sm"
        >
          <span className="relative flex size-2">
            {profile.availability.open && (
              <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400/70" />
            )}
            <span
              className={cn(
                'relative inline-flex size-2 rounded-full',
                profile.availability.open ? 'bg-emerald-400' : 'bg-muted-foreground',
              )}
            />
          </span>
          {profile.availability.label}
        </motion.p>

        <motion.p variants={fadeUp} className="text-base leading-relaxed text-foreground/85 sm:text-lg">
          {profile.headline}
        </motion.p>

        <motion.a
          variants={fadeUp}
          href="#contact"
          className="group/cta inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background shadow-lg shadow-black/20 transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
        >
          Get in touch
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" aria-hidden />
        </motion.a>
      </motion.div>

      {/* ---------- Tech strip ---------- */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative z-30 mt-auto pt-10 pb-6 md:absolute md:inset-x-0 md:bottom-4 md:pt-0 md:pb-0"
      >
        <Marquee>
          {profile.marqueeTech.map((key) => {
            const Icon = getIcon(key)
            return (
              <span key={key} className="flex items-center gap-2.5 px-5 text-sm font-medium text-foreground/50">
                <Icon className="size-4" />
                {getIconLabel(key)}
              </span>
            )
          })}
        </Marquee>
      </motion.div>
    </section>
  )
}
