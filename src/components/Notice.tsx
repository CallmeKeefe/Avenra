import type { ReactNode } from 'react'
import { Info, ShieldCheck, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

type NoticeTone = 'info' | 'privacy' | 'warning'

const TONES: Record<NoticeTone, { wrapper: string; icon: string }> = {
  info: {
    wrapper: 'border-border bg-surface-muted/70 text-muted-foreground',
    icon: 'text-accent-strong',
  },
  privacy: {
    wrapper: 'border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
    icon: 'text-[hsl(var(--evidence-supported-text))]',
  },
  warning: {
    wrapper: 'border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]',
    icon: 'text-[hsl(var(--evidence-mixed-text))]',
  },
}

interface NoticeProps {
  tone?: NoticeTone
  title?: string
  children: ReactNode
  icon?: ReactNode
  className?: string
}

/** Honest disclosure strip used wherever a capability is partial, planned or local-only. */
export function Notice({ tone = 'info', title, children, icon, className }: NoticeProps) {
  const Icon = tone === 'privacy' ? ShieldCheck : tone === 'warning' ? TriangleAlert : Info
  return (
    <div className={cn('flex items-start gap-3 rounded-[14px] border px-4 py-3 text-[13px] leading-relaxed', TONES[tone].wrapper, className)}>
      <span className={cn('mt-0.5 shrink-0', TONES[tone].icon)} aria-hidden="true">
        {icon ?? <Icon className="h-4 w-4" />}
      </span>
      <div className="min-w-0">
        {title ? <p className="font-semibold text-foreground">{title}</p> : null}
        <div className={cn(title && 'mt-1', '[&_p]:mb-0', '[&_a]:underline [&_a]:underline-offset-2')}>{children}</div>
      </div>
    </div>
  )
}
