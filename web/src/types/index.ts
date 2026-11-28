/**
 * Shapes of the content the site renders. They mirror the GROQ projections in
 * `src/content/queries.ts` — the Sanity documents are flattened into these on the way in.
 */

/** A Cloudinary-hosted image. `publicId` is the asset path inside the cloud (e.g. `dinesh-portfolio-new/projects/emall`). */
export interface CloudinaryImage {
  publicId: string
  alt: string
  width?: number
  height?: number
}

export type SocialIcon = 'github' | 'linkedin' | 'mail'

export type Tone = 'primary' | 'accent' | 'tertiary'

export interface NavItem {
  id: string
  label: string
}

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
}

export interface Stat {
  label: string
  value: number
  suffix?: string
  /** Decimal places to show while counting. */
  decimals?: number
}

export interface Profile {
  name: string
  initials: string
  /** Hero paragraph. */
  headline: string
  /** Hero layout: the large words either side of the portrait, e.g. "FULL STACK" / "DEVELOPER". */
  heroLeftWord: string
  heroRightWord: string
  /** Hero portrait — a transparent PNG cutout. */
  heroImage: CloudinaryImage
  /** Keys from the icon registry shown in the hero marquee. */
  marqueeTech: readonly string[]
  location: string
  email: string
  phone: string
  availability: { open: boolean; label: string }
  resumeUrl: string
  socials: readonly SocialLink[]
  stats: readonly Stat[]
  tagline: string
  seo: { title: string; description: string }
}

export type AboutIcon = 'layers' | 'brain' | 'cloud' | 'map-pin' | 'graduation' | 'compass'

export interface AboutPillar {
  icon: AboutIcon
  title: string
  description: string
  tags: readonly string[]
}

export interface AboutFact {
  icon: AboutIcon
  label: string
  value: string
  detail?: string
}

export interface About {
  image: CloudinaryImage
  lead: string
  paragraphs: readonly string[]
  pillars: readonly AboutPillar[]
  facts: readonly AboutFact[]
}

export interface Skill {
  name: string
  /** Key in the icon registry; unknown keys fall back to a generic icon. */
  icon: string
}

export interface SkillCategory {
  id: string
  title: string
  blurb: string
  tone: Tone
  /** Columns spanned on large screens (grid has 3). */
  span: 1 | 2 | 3
  /** Highlights the category as a current focus area. */
  focus?: boolean
  skills: readonly Skill[]
}

export interface Logo extends CloudinaryImage {
  /** `cover` suits photos; `contain` suits logos that must not be cropped. */
  fit?: 'contain' | 'cover'
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  logo: Logo
  /** ISO dates (YYYY-MM-DD). No `endDate` means "present". */
  startDate: string
  endDate?: string
  bullets: readonly string[]
  tech: readonly string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  location: string
  logo: Logo
  startYear: number
  endYear: number
  highlights: readonly string[]
}

export type ProjectCategory = 'web' | 'mobile' | 'ai'

export interface Project {
  id: string
  title: string
  /** Short descriptor shown under the title, e.g. "E-Learning System". */
  tagline?: string
  year: number
  categories: readonly ProjectCategory[]
  /** One-liner for the card. */
  summary: string
  /** Longer description for the detail modal. */
  details: string
  image: CloudinaryImage
  tech: readonly string[]
  /** Only set when a real deployed site exists. */
  liveUrl?: string
  sourceUrl?: string
  featured?: boolean
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  /** ISO date (YYYY-MM-DD) the certificate was issued. */
  issueDate: string
  image: CloudinaryImage
  description: string
  skills: readonly string[]
  /** Public verification link, when the issuer provides one. */
  credentialUrl?: string
  /** e.g. "14.5 hours" */
  duration?: string
  /** Shown as a badge when the document type matters, e.g. "Certificate of completion". */
  kind?: string
  /** Vertical focus (0 = top, 100 = bottom) for the grid thumbnail crop. */
  thumbFocusY?: number
}

/** Everything the page renders, fetched from Sanity in a single request. */
export interface SiteContent {
  profile: Profile
  about: About
  skillCategories: readonly SkillCategory[]
  experience: readonly ExperienceItem[]
  education: readonly EducationItem[]
  projects: readonly Project[]
  certificates: readonly Certificate[]
}
