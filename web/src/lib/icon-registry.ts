import { Code2 } from 'lucide-react'
import type { ComponentType } from 'react'
import { FaAws, FaCss3Alt, FaHtml5, FaJava } from 'react-icons/fa6'
import { RiOpenaiFill } from 'react-icons/ri'
import {
  SiAndroid,
  SiAndroidstudio,
  SiBootstrap,
  SiC,
  SiCloudflare,
  SiCplusplus,
  SiDart,
  SiDotnet,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJira,
  SiJquery,
  SiKotlin,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiSwr,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si'
import { TbBrandVscode } from 'react-icons/tb'

export type IconComponent = ComponentType<{ className?: string }>

interface RegistryEntry {
  label: string
  icon: IconComponent
}

/**
 * Maps the icon keys editors pick in the CMS to components. Keep the keys in sync with
 * `studio/schemaTypes/iconKeys.ts` — unknown keys still render (with a generic icon), so a
 * mismatch never breaks the page.
 */
export const iconRegistry: Record<string, RegistryEntry> = {
  aws: { label: 'AWS', icon: FaAws },
  openai: { label: 'OpenAI API', icon: RiOpenaiFill },
  react: { label: 'React', icon: SiReact },
  nextjs: { label: 'Next.js', icon: SiNextdotjs },
  typescript: { label: 'TypeScript', icon: SiTypescript },
  javascript: { label: 'JavaScript', icon: SiJavascript },
  tailwind: { label: 'Tailwind CSS', icon: SiTailwindcss },
  framer: { label: 'Framer Motion', icon: SiFramer },
  redux: { label: 'Redux', icon: SiRedux },
  swr: { label: 'SWR', icon: SiSwr },
  html5: { label: 'HTML5', icon: FaHtml5 },
  css3: { label: 'CSS3', icon: FaCss3Alt },
  bootstrap: { label: 'Bootstrap', icon: SiBootstrap },
  jquery: { label: 'jQuery', icon: SiJquery },
  nodejs: { label: 'Node.js', icon: SiNodedotjs },
  express: { label: 'Express', icon: SiExpress },
  mongodb: { label: 'MongoDB', icon: SiMongodb },
  postgresql: { label: 'PostgreSQL', icon: SiPostgresql },
  mysql: { label: 'MySQL', icon: SiMysql },
  firebase: { label: 'Firebase', icon: SiFirebase },
  php: { label: 'PHP', icon: SiPhp },
  dotnet: { label: '.NET', icon: SiDotnet },
  python: { label: 'Python', icon: SiPython },
  pandas: { label: 'Pandas', icon: SiPandas },
  numpy: { label: 'NumPy', icon: SiNumpy },
  vercel: { label: 'Vercel', icon: SiVercel },
  netlify: { label: 'Netlify', icon: SiNetlify },
  cloudflare: { label: 'Cloudflare', icon: SiCloudflare },
  flutter: { label: 'Flutter', icon: SiFlutter },
  dart: { label: 'Dart', icon: SiDart },
  android: { label: 'Android', icon: SiAndroid },
  kotlin: { label: 'Kotlin', icon: SiKotlin },
  androidstudio: { label: 'Android Studio', icon: SiAndroidstudio },
  java: { label: 'Java', icon: FaJava },
  cpp: { label: 'C++', icon: SiCplusplus },
  c: { label: 'C', icon: SiC },
  git: { label: 'Git', icon: SiGit },
  github: { label: 'GitHub', icon: SiGithub },
  vscode: { label: 'VS Code', icon: TbBrandVscode },
  figma: { label: 'Figma', icon: SiFigma },
  jira: { label: 'Jira', icon: SiJira },
}

/** Resolves a registry key to an icon, falling back to a generic code icon. */
export function getIcon(key: string): IconComponent {
  return iconRegistry[key]?.icon ?? Code2
}

/** Human label for a registry key (falls back to the key itself). */
export function getIconLabel(key: string): string {
  return iconRegistry[key]?.label ?? key
}
