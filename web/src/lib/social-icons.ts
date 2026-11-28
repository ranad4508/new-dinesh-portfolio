import { Mail } from 'lucide-react'
import type { ComponentType } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

import type { SocialIcon } from '@/types'

export type IconComponent = ComponentType<{ className?: string }>

/** Maps the icon keys used in `profile.socials` to components. */
export const socialIcons: Record<SocialIcon, IconComponent> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  mail: Mail,
}
