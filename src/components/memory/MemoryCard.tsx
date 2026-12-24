'use client'

import { useState } from 'react'
import { Check, History, Link2, Pencil, ShieldCheck, ShieldOff, Trash2, X } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import type {
  MemoryCorrectionRecord,
  MemoryLinkRecord,
  MemoryRecord,
} from '@/lib/memory'
import { useFeatureText } from '@/lib/i18n/use-translation'

interface MemoryCardProps {
  memory: MemoryRecord
  corrections: MemoryCorrectionRecord[]
  links: MemoryLinkRecord[]
  memoriesById: Map<string, MemoryRecord>
  pending: boolean
  onTogglePermission: (memory: MemoryRecord) => void
  onToggleStatus: (memory: MemoryRecord) => void
  onEdit: (memory: MemoryRecord) => void
  onLink: (memory: MemoryRecord) => void
  onDelete: (memory: MemoryRecord) => void
  onUnlink: (link: MemoryLinkRecord) => void
}

function formatDate(value: string, language: string): string {
  try {
    return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value.slice(0, 10)
  }
}

export function MemoryCard({
  memory,
  corrections,
  links,
  memoriesById,
  pending,
  onTogglePermission,
  onToggleStatus,
  onEdit,
  onLink,
  onDelete,
  onUnlink,
}: MemoryCardProps) {
  const { copy, language } = useFeatureText()
  const text = copy.memory
  const [historyOpen, setHistoryOpen] = useState(false)

  const paused = memory.status !== 'active'
  const allowed = memory.permission === 'companion_allowed' && !paused
  const relatedLinks = links.filter(
    (link) => link.fromMemoryId === memory.id || link.toMemoryId === memory.id
  )

  return (
    <article
      aria-labelledby={`memory-${memory.id}-content`}
      className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="violet" size="sm">
          {text.types[memory.type]}
        </Badge>
        <Badge variant={allowed ? 'teal' : 'neutral'} size="sm" icon={allowed ? <ShieldCheck className="h-3 w-3" /> : <ShieldOff className="h-3 w-3" />}>
          {allowed ? text.permissionAllowed : text.permissionBlocked}
        </Badge>
        {paused ? (
          <Badge variant="sand" size="sm">
            {text.statusArchived}
          </Badge>
        ) : null}
        {memory.confidence === 'explicit' ? (
          <span className="text-[11.5px] text-muted-foreground">{text.confidenceExplicit}</span>
        ) : null}
      </div>

      <p
        id={`memory-${memory.id}-content`}
        className="mt-3 whitespace-pre-line break-words text-[15.5px] leading-relaxed text-foreground"
      >
        {memory.content}
      </p>

      <p className="mt-3 text-[12px] text-muted-foreground">
        {text.addedLabel.replace('{date}', formatDate(memory.createdAt, language))}
        <span aria-hidden="true"> · </span>
        {text.confirmedLabel.replace('{date}', formatDate(memory.lastConfirmedAt, language))}
      </p>

      {relatedLinks.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-1.5 border-t border-border pt-3">
          {relatedLinks.map((link) => {
            const outgoing = link.fromMemoryId === memory.id
            const otherId = outgoing ? link.toMemoryId : link.fromMemoryId
            const other = memoriesById.get(otherId)
            return (
              <li
                key={link.id}
                className="flex items-center justify-between gap-2 rounded-[10px] bg-surface-muted/70 px-2.5 py-2 text-[12.5px]"
              >
                <span className="min-w-0 truncate text-foreground/85">
                  <span className="font-medium text-accent-strong">{text.linkKinds[link.kind]}</span>
                  <span aria-hidden="true"> · </span>
                  {other ? other.content : otherId}
                </span>
                <button
                  type="button"
                  onClick={() => onUnlink(link)}
                  disabled={pending}
                  aria-label={`${text.linkRemove}: ${link.kind}`}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
        <Button
          variant="quiet"
          size="sm"
          onClick={() => onTogglePermission(memory)}
          disabled={pending || paused}
          title={paused ? text.pausedNote : undefined}
        >
          {memory.permission === 'companion_allowed' ? (
            <ShieldOff className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          {memory.permission === 'companion_allowed' ? text.blockAction : text.allowAction}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onEdit(memory)} disabled={pending}>
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          {text.editAction}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onToggleStatus(memory)} disabled={pending}>
          {paused ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <History className="h-3.5 w-3.5" aria-hidden="true" />}
          {paused ? text.resumeAction : text.pauseAction}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onLink(memory)} disabled={pending}>
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          {text.linkAction}
        </Button>
        {corrections.length > 0 ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setHistoryOpen((value) => !value)}
            aria-expanded={historyOpen}
            aria-controls={`memory-${memory.id}-history`}
          >
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            {text.historyAction.replace('{count}', String(corrections.length))}
          </Button>
        ) : null}
        <Button variant="ghost" size="sm" onClick={() => onDelete(memory)} disabled={pending} className="text-[hsl(var(--evidence-contradicted-text))]">
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          {text.deleteAction}
        </Button>
      </div>

      {paused ? (
        <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{text.pausedNote}</p>
      ) : null}

      {historyOpen && corrections.length > 0 ? (
        <section
          id={`memory-${memory.id}-history`}
          aria-label={text.historyTitle}
          className="mt-4 rounded-[14px] border border-border bg-surface-muted/50 p-3.5"
        >
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {text.historyTitle}
          </h3>
          <ol className="mt-2.5 flex flex-col gap-3">
            {corrections.map((correction) => (
              <li key={correction.id} className="text-[12.5px] leading-relaxed">
                <p className="font-medium text-foreground">
                  {text.historyEntry.replace('{date}', formatDate(correction.createdAt, language))}
                </p>
                <p className="mt-1 text-foreground/80">
                  <span className="font-semibold">{text.previousLabel}:</span> {correction.previousContent}
                </p>
                <p className="mt-0.5 text-foreground/80">
                  <span className="font-semibold">{text.nextLabel}:</span> {correction.nextContent}
                </p>
                {correction.reason ? (
                  <p className="mt-0.5 text-muted-foreground">
                    <span className="font-semibold">{text.historyReason}:</span> {correction.reason}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </article>
  )
}
