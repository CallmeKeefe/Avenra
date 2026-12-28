'use client'

import { type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'quiet' | 'danger' | 'ink' | 'dashed'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'

interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const baseStyles =
  'inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-55 disabled:shadow-none'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-foreground shadow-key hover:bg-accent-hover active:translate-y-[2px] active:shadow-key-press',
  secondary:
    'border border-border bg-surface text-foreground shadow-[0_2px_0_0_hsl(var(--border))] hover:border-border-strong hover:bg-surface-muted active:translate-y-[1px] active:shadow-none',
  ghost: 'bg-transparent text-foreground hover:bg-surface-muted',
  quiet: 'bg-transparent text-accent-strong hover:bg-violet-tint',
  danger:
    'border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] text-[hsl(var(--evidence-contradicted-text))] hover:brightness-95',
  ink: 'bg-ink text-ink-foreground shadow-key-ink hover:bg-ink-soft active:translate-y-[2px] active:shadow-none',
  dashed:
    'border border-dashed border-border-strong bg-transparent text-foreground hover:border-accent hover:bg-violet-tint/60 hover:text-accent-strong',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 rounded-lg px-3 text-[13px]',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
  icon: 'h-11 w-11',
  'icon-sm': 'h-9 w-9 rounded-lg',
}

export function buttonStyles({ variant = 'primary', size = 'md', className }: ButtonStyleOptions = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className)
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

export function Button({ variant = 'primary', size = 'md', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />
}
