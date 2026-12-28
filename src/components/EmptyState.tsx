import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  body: string
  action?: ReactNode
  tone?: 'ink' | 'paper'
  className?: string
}

export function EmptyState({ icon: Icon, title, body, action, tone = 'paper', className }: EmptyStateProps) {
  const isInk = tone === 'ink'

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[22px]',
        isInk
          ? 'bg-ink px-6 py-9 text-ink-foreground shadow-desk sm:px-10 sm:py-12'
          : 'border border-dashed border-border-strong bg-surface-muted/60 px-6 py-9 sm:px-10',
        className
      )}
    >
      {Icon ? (
        <span
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-full',
            isInk ? 'bg-ink-soft text-ink-foreground' : 'bg-surface text-accent-strong'
          )}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
      ) : null}
      <h2
        className={cn(
          'mt-5 text-balance font-serif text-[1.65rem] leading-[1.1] sm:text-[2rem]',
          isInk ? 'text-ink-foreground' : 'text-foreground'
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          'mt-3 max-w-xl text-pretty text-[15px] leading-relaxed',
          isInk ? 'text-ink-muted' : 'text-muted-foreground'
        )}
      >
        {body}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}

interface LoadingStateProps {
  label: string
  rows?: number
  className?: string
}

export function LoadingState({ label, rows = 3, className }: LoadingStateProps) {
  return (
    <div role="status" className={cn('space-y-3', className)}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="h-[68px] animate-pulse rounded-[16px] border border-border/70 bg-surface-muted/70"
          style={{ width: index === rows - 1 && rows > 1 ? '70%' : '100%' }}
        />
      ))}
    </div>
  )
}
