import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface FieldProps {
  label: string
  htmlFor?: string
  help?: string
  helpId?: string
  optional?: string
  className?: string
  children: ReactNode
}

/**
 * Shared field scaffold: label, optional marker, control and helper text.
 * Use htmlFor when the control is a single input; omit it for grouped controls.
 */
export function Field({ label, htmlFor, help, helpId, optional, className, children }: FieldProps) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        {htmlFor ? (
          <label htmlFor={htmlFor} className="block text-[13px] font-semibold text-foreground">
            {label}
          </label>
        ) : (
          <h3 className="font-sans text-[13px] font-semibold leading-none text-foreground">{label}</h3>
        )}
        {optional ? (
          <span className="text-right text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted-foreground/85">
            {optional}
          </span>
        ) : null}
      </div>
      {children}
      {help ? (
        <p id={helpId} className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
          {help}
        </p>
      ) : null}
    </div>
  )
}
