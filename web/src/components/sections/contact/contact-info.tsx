import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentType } from 'react'

import { buttonStyles } from '@/components/ui/button-styles'
import { Reveal } from '@/components/ui/reveal'
import { useContent } from '@/content/use-content'
import { socialIcons } from '@/lib/social-icons'
import { cn } from '@/lib/utils'

type IconComponent = ComponentType<{ className?: string }>

interface InfoRowProps {
  icon: IconComponent
  label: string
  value: string
  href?: string
  /** Adds a copy-to-clipboard button. */
  copyable?: boolean
}

/** Writes to the clipboard and reports "copied" for a couple of seconds. */
function useCopy(text: string) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      /* Clipboard unavailable (insecure context / permissions) — the link still works. */
    }
  }
  return { copied, copy }
}

function InfoRow({ icon: Icon, label, value, href, copyable }: InfoRowProps) {
  const { copied, copy } = useCopy(value)
  const content = (
    <>
      <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{label}</span>
      <span className="mt-0.5 block truncate font-medium">{value}</span>
    </>
  )

  return (
    <li className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-primary/40">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/25">
        <Icon className="size-5 text-primary" aria-hidden />
      </span>

      {href ? (
        <a href={href} className="min-w-0 flex-1">
          {content}
        </a>
      ) : (
        <div className="min-w-0 flex-1">{content}</div>
      )}

      {copyable && (
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
          className={cn(
            'relative flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground',
            copied && 'text-success',
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'done' : 'copy'}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </motion.span>
          </AnimatePresence>
          <span role="status" className="sr-only">
            {copied ? `${label} copied to clipboard` : ''}
          </span>
        </button>
      )}
    </li>
  )
}

export function ContactInfo() {
  const { profile } = useContent()
  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-col gap-3">
        <Reveal delay={0.05}>
          <InfoRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} copyable />
        </Reveal>
        <Reveal delay={0.12}>
          <InfoRow
            icon={Phone}
            label="Phone"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            copyable
          />
        </Reveal>
        <Reveal delay={0.19}>
          <InfoRow icon={MapPin} label="Location" value={profile.location} />
        </Reveal>
      </ul>

      <Reveal delay={0.25}>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({ variant: 'outline' })}
        >
          <Download className="size-4" aria-hidden />
          Download resume
        </a>
      </Reveal>

      <Reveal delay={0.3}>
        <p className="mb-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">Find me online</p>
        <div className="flex gap-3">
          {profile.socials
            .filter((s) => s.icon !== 'mail')
            .map(({ label, href, icon }) => {
              const Icon = socialIcons[icon]
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="glass flex size-12 items-center justify-center rounded-full text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/60 hover:text-primary"
                >
                  <Icon className="size-5" />
                </a>
              )
            })}
        </div>
      </Reveal>
    </div>
  )
}
