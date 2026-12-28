import Link from 'next/link'
import { cn } from '@/lib/utils'

interface BrandMarkProps {
  className?: string
  /** Tailwind fill utility for the dot. Defaults to the violet accent. */
  dotClassName?: string
}

/** The Avenra "Rising Question" mark: an A, a rising arc, and a seed of doubt. */
export function BrandMark({ className, dotClassName = 'fill-accent' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={cn('h-8 w-8 shrink-0', className)}
    >
      <path
        d="M8.4 33 20 6.8 31.6 33"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.4 26.4Q20 21.4 27.6 26.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="15.6" r="2.5" className={dotClassName} />
    </svg>
  )
}

interface LogoProps {
  className?: string
  onNavigate?: () => void
  /** Mark only — for compact headers, app surfaces and tight rails. */
  compact?: boolean
  /** Invert for ink surfaces. */
  tone?: 'default' | 'light'
}

export function Logo({ className, onNavigate, compact = false, tone = 'default' }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Avenra — home"
      className={cn(
        'group inline-flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar',
        className
      )}
    >
      <BrandMark
        className={cn(
          'h-8 w-8 transition-transform duration-200 group-hover:-rotate-3',
          tone === 'light' ? 'text-ink-foreground' : 'text-foreground',
          tone === 'light' && '[&_circle]:fill-[hsl(var(--stage-challenge))]'
        )}
      />
      {compact ? null : (
        <span
          className={cn(
            'font-serif text-[1.6rem] leading-none tracking-[-0.02em]',
            tone === 'light' ? 'text-ink-foreground' : 'text-foreground'
          )}
        >
          Avenra
        </span>
      )}
    </Link>
  )
}
