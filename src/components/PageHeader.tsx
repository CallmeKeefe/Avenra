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
    <header className={cn('max-w-3xl rise', className)}>
      {eyebrow ? (
        <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
          <span className="h-px w-6 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-balance text-[2.15rem] leading-[1.03] text-foreground sm:text-5xl lg:text-[3.15rem]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl text-pretty text-[16.5px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  )
}
