import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

import { buttonStyles } from '@/components/ui/button-styles'
import { useActiveSection } from '@/hooks/use-active-section'
import { useLockScroll } from '@/hooks/use-lock-scroll'
import { navItems, sectionIds } from '@/data/navigation'
import { useContent } from '@/content/use-content'
import { cn, ease } from '@/lib/utils'

import { ThemeToggle } from './theme-toggle'

interface NavbarProps {
  /** Hold the entrance animation until the preloader has finished. */
  ready: boolean
}

/**
 * Floating glass navbar. Slides away while scrolling down, returns on scroll up,
 * highlights the active section with a shared-layout pill, and collapses into a
 * full-screen menu on small screens.
 */
export function Navbar({ ready }: NavbarProps) {
  const { profile } = useContent()
  const active = useActiveSection(sectionIds)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollY } = useScroll()

  useLockScroll(menuOpen)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > 160 && !menuOpen)
  })

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: hidden ? -90 : 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.5, ease: ease.out }}
        className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        <nav
          aria-label="Primary"
          className="glass flex w-full max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pr-2 pl-2 shadow-lg shadow-black/10 lg:w-auto lg:justify-center"
        >
          <a
            href="#home"
            aria-label={`${profile.name} — home`}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-strong to-accent font-display text-sm font-bold text-white"
          >
            {profile.initials}
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-sm transition-colors',
                      isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-primary/15 ring-1 ring-primary/30"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <a href="#contact" className={buttonStyles({ size: 'md', className: 'hidden sm:inline-flex' })}>
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary/10 lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onKeyDown={(e) => e.key === 'Escape' && closeMenu()}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background/90 px-8 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: ease.out }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    className={cn(
                      'flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight transition-colors sm:text-5xl',
                      active === item.id ? 'text-gradient' : 'text-foreground/80 hover:text-foreground',
                    )}
                  >
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
