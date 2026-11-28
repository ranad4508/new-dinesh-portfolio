import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { useId, useRef, type ComponentProps } from 'react'

import { buttonStyles } from '@/components/ui/button-styles'
import { SpotlightCard } from '@/components/ui/spotlight-card'
import { useContactForm } from '@/hooks/use-contact-form'
import { useContent } from '@/content/use-content'
import { buildMailto } from '@/lib/email'
import { HONEYPOT_FIELD, limits, type ContactValues } from '@/lib/validation'
import { cn, ease } from '@/lib/utils'

const inputStyles =
  'w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-4 focus:ring-primary/15 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/15'

interface FieldProps {
  name: keyof ContactValues
  label: string
  value: string
  error?: string
  optional?: boolean
  multiline?: boolean
  onChange: ComponentProps<'input'>['onChange'] & ComponentProps<'textarea'>['onChange']
  inputProps?: ComponentProps<'input'>
  className?: string
}

/** Labelled input/textarea with an associated, announced error message. */
function Field({ name, label, value, error, optional, multiline, onChange, inputProps, className }: FieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    value,
    onChange,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="font-mono text-[11px] font-normal text-muted-foreground">optional</span>}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} maxLength={limits.message + 200} className={cn(inputStyles, 'resize-y')} />
      ) : (
        <input {...shared} {...inputProps} className={inputStyles} />
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <span className="mt-1.5 flex items-center gap-1.5 text-xs text-danger">
              <AlertCircle className="size-3.5 shrink-0" aria-hidden />
              {error}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ContactForm() {
  const { profile } = useContent()
  const formRef = useRef<HTMLFormElement>(null)
  const { values, errors, status, failure, onChange, onSubmit, reset } = useContactForm(formRef)
  const sending = status === 'sending'

  return (
    <SpotlightCard>
      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          {status === 'sent' ? (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: ease.out }}
              className="flex min-h-[26rem] flex-col items-center justify-center gap-4 text-center"
            >
              <motion.span
                initial={{ scale: 0.4, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }}
                className="flex size-16 items-center justify-center rounded-full bg-success/15 ring-1 ring-success/30"
              >
                <CheckCircle2 className="size-8 text-success" aria-hidden />
              </motion.span>
              <h3 className="font-display text-2xl font-bold">Message sent</h3>
              <p className="max-w-sm text-muted-foreground">
                Thanks for reaching out — I&apos;ll read it and get back to you.
              </p>
              <button type="button" onClick={reset} className={buttonStyles({ variant: 'outline', className: 'mt-2' })}>
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              noValidate
              onSubmit={onSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  name="name"
                  label="Your name"
                  value={values.name}
                  error={errors.name}
                  onChange={onChange}
                  inputProps={{ autoComplete: 'name', placeholder: 'Jane Doe', maxLength: limits.name + 20 }}
                />
                <Field
                  name="email"
                  label="Email"
                  value={values.email}
                  error={errors.email}
                  onChange={onChange}
                  inputProps={{ type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' }}
                />
              </div>

              <Field
                name="subject"
                label="Subject"
                value={values.subject}
                error={errors.subject}
                onChange={onChange}
                inputProps={{ placeholder: "Let's talk about…", maxLength: limits.subject + 20 }}
              />

              <Field
                name="phone"
                label="Phone"
                optional
                value={values.phone}
                error={errors.phone}
                onChange={onChange}
                inputProps={{ type: 'tel', autoComplete: 'tel', placeholder: '+1 555 000 0000' }}
              />

              <Field
                name="message"
                label="Message"
                multiline
                value={values.message}
                error={errors.message}
                onChange={onChange}
              />

              {/* Spam trap — hidden from people and assistive tech; bots tend to fill every input. The name/label are
                  intentionally meaningless so autofill and password managers leave it alone. */}
              <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Leave this field empty
                  <input
                    type="text"
                    name={HONEYPOT_FIELD}
                    tabIndex={-1}
                    autoComplete="off"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    data-bwignore="true"
                    data-form-type="other"
                  />
                </label>
              </div>

              <div role="alert" aria-live="assertive">
                {status === 'error' && failure && (
                  <div className="flex items-start gap-3 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm">
                    <AlertCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
                    <p className="text-foreground/90">
                      {failure.message}{' '}
                      <a href={buildMailto(profile.email, values)} className="font-medium text-primary underline underline-offset-2">
                        Email me directly instead
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className={buttonStyles({ variant: 'primary', className: 'w-full disabled:opacity-70' })}
              >
                {sending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  )
}
