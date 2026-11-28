import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-all duration-300 focus-visible:outline-offset-4 active:scale-[0.97]'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary-strong text-primary-foreground shadow-[0_8px_30px_-6px_color-mix(in_oklab,var(--primary-strong)_70%,transparent)] hover:shadow-[0_12px_40px_-4px_color-mix(in_oklab,var(--primary-strong)_85%,transparent)] hover:brightness-110',
  outline:
    'glass text-foreground hover:border-primary/60 hover:bg-primary/10',
  ghost: 'text-muted-foreground hover:bg-primary/10 hover:text-foreground',
}

const sizes: Record<Size, string> = {
  md: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
}

/** Class-name builder for anything that should look like a button (links or real buttons). */
export function buttonStyles({
  variant = 'primary',
  size = 'lg',
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}
