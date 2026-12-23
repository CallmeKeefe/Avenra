'use client'

import { useCallback, useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

type DialogVariant = 'panel' | 'sheet' | 'dialog'

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  variant?: DialogVariant
  className?: string
  closeLabel?: string
  /** Optional selector for the element that should receive focus when opened. */
  initialFocus?: string
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

const VARIANT_STYLES: Record<Exclude<DialogVariant, 'dialog'>, string> = {
  panel:
    'fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-[55] max-h-[72vh] overflow-y-auto rounded-[22px] border border-border bg-surface shadow-lift panel-in sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[400px]',
  sheet:
    'fixed inset-x-0 bottom-0 z-[55] max-h-[88vh] overflow-y-auto rounded-t-[24px] border border-border bg-surface shadow-lift sheet-in sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[440px] sm:rounded-none sm:rounded-l-[24px] sm:border-y-0 sm:border-r-0',
}

/**
 * Accessible floating surface: a corner panel, a side/bottom sheet, or a centered dialog.
 * Handles focus entry and trapping, Escape to close, scroll locking and focus restore.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  variant = 'panel',
  className,
  closeLabel = 'Close',
  initialFocus,
}: DialogProps) {
  const titleId = useId()
  const descriptionId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null
      )
      if (focusable.length === 0) {
        event.preventDefault()
        panelRef.current.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    },
    [onClose]
  )

  useEffect(() => {
    if (!open) return
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    const panel = panelRef.current
    if (panel) {
      const preferred = initialFocus ? panel.querySelector<HTMLElement>(initialFocus) : null
      const focusable = preferred ?? panel.querySelector<HTMLElement>(FOCUSABLE)
      ;(focusable ?? panel).focus({ preventScroll: true })
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus?.({ preventScroll: true })
    }
  }, [open, handleKeyDown, initialFocus])

  if (!open) return null

  const surface = (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      tabIndex={-1}
      className={cn(
        'flex flex-col outline-none',
        variant === 'dialog'
          ? 'pointer-events-auto w-[min(34rem,100%)] max-h-[86vh] overflow-y-auto rounded-[22px] border border-border bg-surface shadow-lift panel-in'
          : VARIANT_STYLES[variant],
        className
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <h2 id={titleId} className="text-balance font-serif text-[1.4rem] leading-tight text-foreground">
            {title}
          </h2>
          {description ? (
            <p id={descriptionId} className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="-mr-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </div>
      <div className="min-h-0 flex-1 px-5 py-5 sm:px-6">{children}</div>
    </div>
  )

  return (
    <div className="fixed inset-0 z-[55]">
      <div className="scrim absolute inset-0 backdrop-blur-[2px]" aria-hidden="true" onClick={onClose} />
      {variant === 'dialog' ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">{surface}</div>
      ) : (
        surface
      )}
    </div>
  )
}
