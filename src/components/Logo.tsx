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
        'group inline-flex items-end gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar',
        className
      )}
    >
      <span className="font-serif text-[1.7rem] leading-none tracking-[-0.02em] text-foreground">Avenra</span>
      <span
        className="mb-[5px] h-[7px] w-[7px] rounded-full bg-accent transition-transform duration-200 group-hover:scale-125"
        aria-hidden="true"
      />
    </Link>
  )
}
