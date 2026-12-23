'use client'

import { type ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/utils'

type InputProps = ComponentPropsWithRef<'input'>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'flex h-11 w-full rounded-lg border border-border bg-surface px-3.5 py-2 text-sm text-foreground shadow-sm transition-colors',
        'placeholder:text-muted-foreground/70',
        'hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[hsl(var(--evidence-contradicted-border))]',
        className
      )}
      {...props}
    />
  )
}
