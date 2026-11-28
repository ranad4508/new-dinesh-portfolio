import { useCallback, useState, type ChangeEvent, type FormEvent, type RefObject } from 'react'

import { useContent } from '@/content/use-content'
import { EmailError, sendContactMessage } from '@/lib/email'
import {
  HONEYPOT_FIELD,
  contactFields,
  emptyContact,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from '@/lib/validation'

export type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

/**
 * State and behaviour for the contact form: field values, per-field validation
 * (shown after the first submit attempt, then live), honeypot spam check and sending.
 */
export function useContactForm(formRef: RefObject<HTMLFormElement | null>) {
  const { profile } = useContent()
  const [values, setValues] = useState<ContactValues>(emptyContact)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [failure, setFailure] = useState<EmailError | null>(null)

  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = event.target
      const next = { ...values, [name]: value }
      setValues(next)
      // After a failed submit, re-validate as the user fixes things.
      if (submitted) setErrors(validateContact(next))
    },
    [values, submitted],
  )

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (status === 'sending') return

      setSubmitted(true)
      const found = validateContact(values)
      setErrors(found)

      const firstInvalid = contactFields.find((field) => found[field])
      if (firstInvalid) {
        const element = formRef.current?.elements.namedItem(firstInvalid)
        if (element instanceof HTMLElement) element.focus()
        return
      }

      // Spam trap: real visitors never see or fill this field. Pretend success for bots.
      const trap = formRef.current?.elements.namedItem(HONEYPOT_FIELD)
      if (trap instanceof HTMLInputElement && trap.value) {
        // Never silent: if autofill ever trips this for a real person, it shows up in the console.
        console.warn('[contact] Spam trap was filled in — message NOT sent.')
        setStatus('sent')
        return
      }

      setStatus('sending')
      setFailure(null)
      try {
        await sendContactMessage(values, profile.name)
        setStatus('sent')
        setValues(emptyContact)
        setSubmitted(false)
        setErrors({})
      } catch (error) {
        setFailure(error instanceof EmailError ? error : new EmailError('Something went wrong.', 'network'))
        setStatus('error')
      }
    },
    [status, values, formRef, profile.name],
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setFailure(null)
  }, [])

  return { values, errors, status, failure, onChange, onSubmit, reset }
}
