import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  onNavigate?: () => void
}

export function Logo({ className, onNavigate }: LogoProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="Avenra — home"
      className={cn(
        'inline-flex items-baseline gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar',
        className
      )}
    >
      <span className="font-serif text-[1.65rem] leading-none tracking-tight text-foreground">Avenra</span>
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
    </Link>
  )
}
