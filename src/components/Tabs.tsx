'use client'

import { useRef, type KeyboardEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface TabItem {
  id: string
  label: string
  icon?: LucideIcon
  count?: number
}

interface TabsProps {
  items: TabItem[]
  value: string
  onChange: (id: string) => void
  idBase: string
  label: string
  className?: string
  tone?: 'paper' | 'ink'
}

/** Horizontal tab strip with arrow-key roving focus. Panels use id `${idBase}-panel-${id}`. */
export function Tabs({ items, value, onChange, idBase, label, className, tone = 'paper' }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const isInk = tone === 'ink'

  const move = (index: number) => {
    const next = items[(index + items.length) % items.length]
    onChange(next.id)
    const list = listRef.current
    const target = list?.querySelector<HTMLButtonElement>(`#${CSS.escape(`${idBase}-tab-${next.id}`)}`)
    target?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      move(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      move(items.length - 1)
    }
  }

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      className={cn(
        'no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-b px-1 sm:gap-2',
        isInk ? 'border-ink-line' : 'border-border',
        className
      )}
    >
      {items.map((item, index) => {
        const active = item.id === value
        const Icon = item.icon
        return (
          <button
            key={item.id}
            id={`${idBase}-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={`${idBase}-panel-${item.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              'relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-t-[10px] px-3 py-2.5 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              active
                ? isInk
                  ? 'text-ink-foreground'
                  : 'text-accent-strong'
                : isInk
                  ? 'text-ink-muted hover:text-ink-foreground'
                  : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
            {item.label}
            {typeof item.count === 'number' ? (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 font-mono text-[11px] leading-none tabular-nums',
                  isInk
                    ? 'bg-ink-soft text-ink-muted'
                    : active
                      ? 'bg-violet-tint text-accent-strong'
                      : 'bg-surface-muted text-muted-foreground'
                )}
              >
                {item.count}
              </span>
            ) : null}
            {active ? (
              <span
                aria-hidden="true"
                className={cn('absolute inset-x-2 bottom-0 h-[2px] rounded-full', isInk ? 'bg-ink-foreground' : 'bg-accent')}
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
