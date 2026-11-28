'use client'

import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { Preloader } from '@/components/layout/preloader'
import { ScrollProgress } from '@/components/layout/scroll-progress'
import { About } from '@/components/sections/about'
import { Certificates } from '@/components/sections/certificates'
import { Contact } from '@/components/sections/contact'
import { Experience } from '@/components/sections/experience'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { PointerGlow } from '@/components/ui/pointer-glow'

const PRELOADED_KEY = 'portfolio:preloaded'

/**
 * The whole page. The content is already in the server-rendered HTML (good for SEO and link previews);
 * this component adds the interactivity and the once-per-session intro.
 *
 * `data-intro` on <html> is decided by an inline script in the root layout *before* paint:
 *   show → a dark cover hides the page until we hydrate, then the preloader takes over
 *   skip → returning visitor / reduced motion: no intro
 */
export function SiteShell() {
  const [introActive, setIntroActive] = useState(false)
  // Hero entrance animations wait for this, so they play after the intro curtain rather than behind it.
  const [ready, setReady] = useState(false)

  // Synchronises React with an external system: the `data-intro` attribute the boot script set on <html>
  // before hydration. (That value can't be known during the server render, so it must be read in an effect.)
  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.intro === 'show') {
      root.dataset.intro = 'running' // hides the static cover; the preloader overlay is now in charge
      // oxlint-disable-next-line react/set-state-in-effect
      setIntroActive(true)
    } else {
      // oxlint-disable-next-line react/set-state-in-effect
      setReady(true)
    }
  }, [])

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADED_KEY, '1')
    } catch {
      /* ignore — the intro would simply replay on reload */
    }
    document.documentElement.dataset.intro = 'skip'
    setIntroActive(false)
    setReady(true)
  }, [])

  return (
    // reducedMotion="user" makes every Motion animation respect the OS setting.
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{introActive && <Preloader onComplete={finishIntro} />}</AnimatePresence>

      <ScrollProgress />
      <PointerGlow />
      <Navbar ready={ready} />

      <main className="relative">
        <Hero ready={ready} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}
