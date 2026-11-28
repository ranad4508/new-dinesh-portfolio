export interface ContactValues {
  name: string
  email: string
  subject: string
  /** Optional. */
  phone: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>

export const emptyContact: ContactValues = { name: '', email: '', subject: '', phone: '', message: '' }

/** Field order, used to focus the first invalid field. */
/**
 * Name of the hidden spam-trap input. Deliberately NOT a name browsers/password managers autofill
 * (an earlier "company" field got auto-filled for real visitors, silently swallowing their messages).
 */
export const HONEYPOT_FIELD = 'hp_leave_blank'

export const contactFields = ['name', 'email', 'subject', 'phone', 'message'] as const

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[\d\s().-]{7,20}$/

export const limits = { name: 80, subject: 120, message: 2000 } as const

/** Validates trimmed values; returns an error message per invalid field. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()
  const phone = values.phone.trim()

  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > limits.name) errors.name = `Keep your name under ${limits.name} characters.`

  if (!EMAIL.test(values.email.trim())) errors.email = 'Please enter a valid email address.'

  if (subject.length < 3) errors.subject = 'Please add a short subject.'
  else if (subject.length > limits.subject) errors.subject = `Keep the subject under ${limits.subject} characters.`

  if (phone && !PHONE.test(phone)) errors.phone = 'That phone number looks off — or leave it blank.'

  if (message.length < 10) errors.message = 'Tell me a little more (at least 10 characters).'
  else if (message.length > limits.message) errors.message = `Keep your message under ${limits.message} characters.`

  return errors
}
