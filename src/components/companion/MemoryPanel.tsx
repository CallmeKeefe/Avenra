'use client'

import Link from 'next/link'
import { ArrowUpRight, Database } from 'lucide-react'
import { buttonStyles } from '@/components/Button'
import { Switch } from '@/components/Switch'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { MemoryType } from '@/lib/memory'

export interface CompanionMemoryOption {
  id: string
  content: string
  type: MemoryType
}

interface MemoryPanelProps {
  signedIn: boolean
  memories: CompanionMemoryOption[]
  enabled: boolean
  onToggleEnabled: (next: boolean) => void
  selectedIds: string[]
  onToggleMemory: (id: string) => void
}

/** Lets the learner choose which approved memories Companion may use right now. */
export function MemoryPanel({
  signedIn,
  memories,
  enabled,
  onToggleEnabled,
  selectedIds,
  onToggleMemory,
}: MemoryPanelProps) {
  const { t } = useTranslation()
  const selectedCount = memories.filter((memory) => selectedIds.includes(memory.id)).length

  return (
    <section
      aria-labelledby="companion-memory-heading"
      className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"
    >
      <h2
        id="companion-memory-heading"
        className="flex items-center gap-2 font-serif text-[1.3rem] leading-tight text-foreground"
      >
        <Database className="h-4 w-4 text-accent-strong" aria-hidden="true" />
        {t('memoryPanel.title')}
      </h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{t('memoryPanel.body')}</p>

      {!signedIn ? (
        <div className="mt-4 rounded-[14px] border border-dashed border-border-strong bg-surface-muted/40 p-4">
          <p className="text-[13px] font-medium text-foreground">{t('memoryPanel.signedOutTitle')}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{t('memoryPanel.signedOutBody')}</p>
          <Link
            href="/sign-in"
            className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
          >
            {t('memoryPanel.manage')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : memories.length === 0 ? (
        <div className="mt-4 rounded-[14px] border border-dashed border-border-strong bg-surface-muted/40 p-4">
          <p className="text-[13px] font-medium text-foreground">{t('memoryPanel.emptyTitle')}</p>
          <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{t('memoryPanel.emptyBody')}</p>
          <Link
            href="/memory"
            className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
          >
            {t('memoryPanel.manage')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <Switch
            checked={enabled}
            onChange={onToggleEnabled}
            label={t('memoryPanel.useToggle')}
            className="mt-3 border-b border-border pb-3"
          />
          <p className="mt-3 text-[11.5px] font-medium text-muted-foreground">
            {t('memoryPanel.selected')
              .replace('{count}', String(enabled ? selectedCount : 0))
              .replace('{total}', String(memories.length))}
          </p>
          <ul className="mt-2.5 flex max-h-[260px] flex-col gap-1.5 overflow-y-auto pr-1">
            {memories.map((memory) => {
              const checked = enabled && selectedIds.includes(memory.id)
              return (
                <li key={memory.id}>
                  <label
                    className={
                      enabled
                        ? 'flex cursor-pointer items-start gap-2.5 rounded-[12px] border border-border bg-surface-muted/50 px-3 py-2.5 text-[12.5px] leading-relaxed text-foreground/85 hover:border-border-strong'
                        : 'flex cursor-not-allowed items-start gap-2.5 rounded-[12px] border border-border bg-surface-muted/30 px-3 py-2.5 text-[12.5px] leading-relaxed text-muted-foreground'
                    }
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={!enabled}
                      onChange={() => onToggleMemory(memory.id)}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[hsl(var(--accent))]"
                    />
                    <span className="min-w-0 break-words">{memory.content}</span>
                  </label>
                </li>
              )
            })}
          </ul>
          <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">{t('memoryPanel.includedNote')}</p>
          <Link
            href="/memory"
            className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'mt-2 -ml-2' })}
          >
            {t('memoryPanel.manage')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </>
      )}
    </section>
  )
}
