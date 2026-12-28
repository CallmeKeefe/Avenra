import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type BadgeVariant = 'neutral' | 'violet' | 'teal' | 'sand' | 'ink' | 'outline'
type BadgeSize = 'sm' | 'md'

const variantStyles: Record<BadgeVariant, string> = {
  neutral: 'border-border bg-surface-muted text-muted-foreground',
  violet: 'border-transparent bg-violet-tint text-accent-strong',
  teal: 'border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
  sand: 'border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]',
  ink: 'border-transparent bg-ink text-ink-foreground',
  outline: 'border-border-strong bg-transparent text-foreground',
}

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'gap-1 px-2 py-0.5 text-[11px]',
  md: 'gap-1.5 px-2.5 py-1 text-xs',
}

interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  icon?: ReactNode
  className?: string
  children: ReactNode
}

export function Badge({ variant = 'neutral', size = 'md', icon, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border font-medium leading-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {icon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  )
}
