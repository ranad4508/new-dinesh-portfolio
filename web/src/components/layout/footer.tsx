import { ArrowUp } from 'lucide-react'

import { navItems } from '@/data/navigation'
import { useContent } from '@/content/use-content'
import { socialIcons } from '@/lib/social-icons'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { profile } = useContent()
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative overflow-hidden border-t border-border/60">
      <div className="container-page pt-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#home" className="inline-flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
              <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-primary-strong to-accent font-display text-sm font-bold text-white">
                {profile.initials}
              </span>
              <span className="font-display text-lg font-semibold">{profile.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2.5 text-sm sm:grid-cols-3">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {profile.socials.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon]
              const external = href.startsWith('http')
              return (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="glass flex size-11 items-center justify-center rounded-full text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary"
                >
                  <Icon className="size-[18px]" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {YEAR} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, TypeScript, Tailwind &amp; Motion</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-foreground transition-colors hover:border-primary/60"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>

      {/* Oversized outlined wordmark, cropped by the page edge */}
      <p
        aria-hidden
        className="pointer-events-none mt-6 h-[0.62em] overflow-hidden text-center font-display text-[24vw] leading-[0.9] font-bold tracking-tighter whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_color-mix(in_oklab,var(--foreground)_14%,transparent)] [mask-image:linear-gradient(to_bottom,#000_30%,transparent_100%)]"
      >
        {profile.name.split(' ')[0]}
      </p>
    </footer>
  )
}
