import type { NavItem } from '@/types'

/** Single source of truth for section ids — used by the navbar, scroll-spy and footer. */
export const navItems: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navItems.map((item) => item.id)
