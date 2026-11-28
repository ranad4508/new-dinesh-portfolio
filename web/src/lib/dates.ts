const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

/** Parses a `YYYY-MM-DD` string as a local calendar date (avoids the UTC off-by-one of `new Date(string)`). */
function parseISODate(iso: string): Date {
  const [y = 1970, m = 1, d = 1] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** "2023-11-01" → "Nov 2023". */
export function formatMonthYear(iso: string): string {
  const date = parseISODate(iso)
  return `${MONTHS[date.getMonth()]} ${date.getFullYear()}`
}

/** "Nov 2023 – Jun 2025", or "Nov 2023 – Present" when there is no end date. */
export function formatPeriod(startISO: string, endISO?: string): string {
  return `${formatMonthYear(startISO)} – ${endISO ? formatMonthYear(endISO) : 'Present'}`
}

/** Whole months between two dates, rounded to the nearest month (never less than 1). */
export function monthsBetween(startISO: string, endISO?: string): number {
  const start = parseISODate(startISO).getTime()
  const end = endISO ? parseISODate(endISO).getTime() : Date.now()
  const months = Math.round((end - start) / (1000 * 60 * 60 * 24 * 30.4375))
  return Math.max(1, months)
}

/** "20" → "1 yr 8 mos"; "3" → "3 mos"; "12" → "1 yr". */
export function formatDuration(startISO: string, endISO?: string): string {
  const total = monthsBetween(startISO, endISO)
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts: string[] = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`)
  return parts.join(' ')
}
