import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { useContent } from '@/content/use-content'
import { cn } from '@/lib/utils'

import { ContactForm } from './contact/contact-form'
import { ContactInfo } from './contact/contact-info'

export function Contact() {
  const { profile } = useContent()
  return (
    <section id="contact" className="relative isolate py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 -right-40 size-[28rem] rounded-full bg-primary/12 blur-[130px]" />
        <div className="absolute -bottom-20 -left-40 size-[26rem] rounded-full bg-accent/12 blur-[130px]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="06 — Contact"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">together</span>
            </>
          }
          description="Have a project, an opportunity, or just a question? Send me a message and I'll get back to you."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* min-w-0: lets grid items shrink below their content width, so long emails never force overflow. */}
          <div className="flex min-w-0 flex-col gap-8">
            <Reveal>
              <p
                className={cn(
                  'glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-3 text-sm',
                  !profile.availability.open && 'hidden',
                )}
              >
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability.label}
              </p>
            </Reveal>
            <ContactInfo />
          </div>

          <Reveal delay={0.1} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
