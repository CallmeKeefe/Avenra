import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
  className?: string
}

export function PageHeader({ eyebrow, title, description, children, className }: PageHeaderProps) {
  return (
    <header className={cn('max-w-3xl', className)}>
      {eyebrow ? (
        <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-strong">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-balance text-3xl leading-[1.08] text-foreground sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  )
}
