import type { ContactValues } from './validation'

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'
const TIMEOUT_MS = 15_000

// Must be written out literally: Next.js only inlines NEXT_PUBLIC_* variables for the browser that way.
const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

/** True when all three EmailJS values are present in the environment. */
export const isEmailConfigured = Boolean(serviceId && templateId && publicKey)

/** A pre-filled draft in the visitor's own email app — the fallback when EmailJS isn't configured or fails. */
export function buildMailto(to: string, values: Partial<ContactValues>): string {
  const params = new URLSearchParams()
  if (values.subject?.trim()) params.set('subject', values.subject.trim())
  const body = [values.message?.trim(), values.name?.trim() && `— ${values.name.trim()}`].filter(Boolean).join('\n\n')
  if (body) params.set('body', body)
  // URLSearchParams encodes spaces as "+", which mail clients show literally; use %20.
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${to}${query ? `?${query}` : ''}`
}

export type EmailErrorKind = 'unconfigured' | 'network' | 'rejected'

export class EmailError extends Error {
  /** `unconfigured` → no keys set; `network` → couldn't reach EmailJS; `rejected` → EmailJS said no. */
  readonly kind: EmailErrorKind

  constructor(message: string, kind: EmailErrorKind) {
    super(message)
    this.name = 'EmailError'
    this.kind = kind
  }
}

/**
 * Sends the contact message through EmailJS' REST API. `toName` is the recipient's display name
 * (the template's `to_name`). Throws {@link EmailError} on failure.
 */
export async function sendContactMessage(values: ContactValues, toName: string): Promise<void> {
  if (!isEmailConfigured) {
    throw new EmailError('The contact form is not connected yet.', 'unconfigured')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          phone_number: values.phone.trim() || 'Not provided',
          to_name: toName,
        },
      }),
    })

    if (!response.ok) {
      throw new EmailError('Your message could not be sent.', 'rejected')
    }
  } catch (error) {
    if (error instanceof EmailError) throw error
    throw new EmailError('Could not reach the mail service. Check your connection and try again.', 'network')
  } finally {
    clearTimeout(timer)
  }
}
