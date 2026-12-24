'use client'

import { useId } from 'react'
import { cn } from '@/lib/utils'

interface SwitchProps {
  checked: boolean
  onChange: (next: boolean) => void
  label: string
  description?: string
  disabled?: boolean
  disabledNote?: string
  className?: string
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  disabledNote,
  className,
}: SwitchProps) {
  const id = useId()
  const descriptionId = description ? `${id}-description` : undefined
  const noteId = disabledNote ? `${id}-note` : undefined
  const describedBy = [descriptionId, noteId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex items-start justify-between gap-4 py-3.5', className)}>
      <div className="min-w-0">
        <label
          htmlFor={id}
          className={cn('block text-[14.5px] font-medium', disabled ? 'text-muted-foreground' : 'cursor-pointer text-foreground')}
        >
          {label}
        </label>
        {description ? (
          <p id={descriptionId} className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {disabledNote ? (
          <p id={noteId} className="mt-1 text-[12px] font-medium leading-relaxed text-accent-strong">
            {disabledNote}
          </p>
        ) : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={describedBy}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-50',
          checked ? 'border-accent bg-accent' : 'border-border-strong bg-surface-muted'
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'inline-block h-5 w-5 rounded-full bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.25)] transition-transform duration-150',
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
          )}
        />
      </button>
    </div>
  )
}
