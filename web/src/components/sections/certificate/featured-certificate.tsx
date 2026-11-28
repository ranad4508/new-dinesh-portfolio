import { ArrowUpRight, Clock, Maximize2, ShieldCheck } from 'lucide-react'

import { buttonStyles } from '@/components/ui/button-styles'
import { CloudImage } from '@/components/ui/cloud-image'
import { Reveal } from '@/components/ui/reveal'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { TiltCard } from '@/components/ui/tilt-card'
import { formatMonthYear } from '@/lib/dates'
import type { Certificate } from '@/types'

interface FeaturedCertificateProps {
  certificate: Certificate
  onOpen: (id: string) => void
}

/** Large card for the newest certificate. */
export function FeaturedCertificate({ certificate, onOpen }: FeaturedCertificateProps) {
  return (
    <Reveal>
      <SpotlightCard>
        <article className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <TiltCard max={5}>
            <button
              type="button"
              onClick={() => onOpen(certificate.id)}
              aria-label={`View certificate: ${certificate.title}`}
              className="group/img relative block w-full overflow-hidden rounded-2xl bg-white shadow-2xl shadow-accent/10 ring-1 ring-border"
            >
              <CloudImage
                image={certificate.image}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.03]"
              />
              <span className="glass absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full opacity-0 transition-opacity group-hover/img:opacity-100 group-focus-visible/img:opacity-100">
                <Maximize2 className="size-4" aria-hidden />
              </span>
            </button>
          </TiltCard>

          <div className="flex flex-col items-start gap-5">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-accent-foreground uppercase">
                Latest
              </span>
              {certificate.kind && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[10px] tracking-wider text-accent uppercase">
                  <ShieldCheck className="size-3" aria-hidden />
                  {certificate.kind}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl leading-tight font-bold sm:text-3xl">{certificate.title}</h3>
              <p className="mt-2 text-muted-foreground">
                {certificate.issuer} · {formatMonthYear(certificate.issueDate)}
              </p>
            </div>

            <p className="leading-relaxed text-foreground/80">{certificate.description}</p>

            <ul className="flex flex-wrap gap-2">
              {certificate.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent"
                >
                  {skill}
                </li>
              ))}
              {certificate.duration && (
                <li className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
                  <Clock className="size-3.5" aria-hidden />
                  {certificate.duration}
                </li>
              )}
            </ul>

            <div className="flex flex-wrap gap-3 pt-1">
              <button type="button" onClick={() => onOpen(certificate.id)} className={buttonStyles({ variant: 'primary' })}>
                View certificate
                <Maximize2 className="size-4" aria-hidden />
              </button>
              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: 'outline' })}
                >
                  Verify on Udemy
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  )
}
