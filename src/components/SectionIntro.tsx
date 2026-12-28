import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionIntroProps {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
  headingId?: string
  className?: string
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  action,
  headingId,
  className,
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8',
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <h2 id={headingId} className="text-balance text-[1.75rem] leading-[1.08] text-foreground sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-pretty text-[15.5px] leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
