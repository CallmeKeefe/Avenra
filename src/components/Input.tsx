'use client'

import { type ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/utils'

type InputProps = ComponentPropsWithRef<'input'>

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'flex h-11 w-full rounded-[10px] border border-border bg-surface px-3.5 py-2 text-[15px] text-foreground shadow-[0_1px_0_0_hsl(var(--border)/0.55)] transition-colors',
        'placeholder:text-muted-foreground/65',
        'hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:opacity-55 aria-[invalid=true]:border-[hsl(var(--evidence-contradicted-border))]',
        className
      )}
      {...props}
    />
  )
}
