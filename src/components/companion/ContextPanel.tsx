'use client'

import Link from 'next/link'
import { ArrowUpRight, BookMarked, Paperclip, Plus, X } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Skeleton } from '@/components/Skeleton'
import { STAGE_TONE } from '@/lib/stage-tones'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { LearningSession } from '@/types/session'

interface ContextPanelProps {
  status: 'loading' | 'ready' | 'error'
  session?: LearningSession
  attached: boolean
  onToggle: () => void
}

/** Shows exactly what the companion could see — and nothing more. */
export function ContextPanel({ status, session, attached, onToggle }: ContextPanelProps) {
  const { t } = useTranslation()
  const stage = session?.currentStage
  const tone = stage ? STAGE_TONE[stage] : null

  return (
    <section
      aria-labelledby="companion-context-heading"
      className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"
    >
      <h2 id="companion-context-heading" className="font-serif text-[1.3rem] leading-tight text-foreground">
        {t('companion.contextTitle')}
      </h2>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{t('companion.contextBody')}</p>

      <div className="mt-4">
        {status === 'loading' ? (
          <div className="space-y-2.5" aria-hidden="true">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-4/5" />
          </div>
        ) : status === 'error' ? (
          <p role="alert" className="rounded-[12px] border border-border bg-surface-muted px-3.5 py-3 text-[12.5px] text-muted-foreground">
            {t('common.errorTitle')}
          </p>
        ) : session ? (
          <div className="rounded-[16px] border border-border bg-surface-muted/60 p-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {t('companion.contextCurrent')}
            </p>
            <p className="mt-1.5 break-words font-serif text-[1.1rem] leading-snug text-foreground">
              {getSessionDisplayTitle(session)}
            </p>
            {tone && stage ? (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: tone.color }}
                  aria-hidden="true"
                />
                {t('companion.contextStage', { stage: t(`stages.${stage}`) })}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant={attached ? 'secondary' : 'primary'}
                onClick={onToggle}
                aria-pressed={attached}
              >
                {attached ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {attached ? t('companion.contextRemove') : t('companion.contextAttach')}
              </Button>
              <Link
                href={`/workspace/${session.id}`}
                className={buttonStyles({ variant: 'quiet', size: 'sm' })}
              >
                {t('companion.contextOpenInquiry')}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-[16px] border border-dashed border-border-strong bg-surface-muted/40 p-4">
            <p className="text-[13px] font-medium text-foreground">{t('companion.contextNoInquiry')}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{t('companion.contextEmptyBody')}</p>
            <Link
              href="/workspace/new"
              className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'mt-3' })}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t('navigation.newInquiry')}
            </Link>
          </div>
        )}
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="inline-flex items-center gap-1.5 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            {t('companion.attachmentsLabel')}
          </h3>
          {attached && session ? (
            <Badge variant="violet" size="sm">
              {t('companion.contextAttached')}
            </Badge>
          ) : null}
        </div>
        {attached && session ? (
          <ul className="mt-2.5 space-y-2">
            <li className="flex items-start justify-between gap-2 rounded-[12px] border border-border bg-surface px-3 py-2.5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {t('companion.contextCurrent')}
                </p>
                <p className="mt-0.5 truncate text-[13px] font-medium text-foreground">
                  {getSessionDisplayTitle(session)}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggle}
                aria-label={`${t('companion.contextRemove')}: ${getSessionDisplayTitle(session)}`}
                className="-mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          </ul>
        ) : (
          <div className="mt-2.5">
            <p className="text-[13px] font-medium text-foreground">{t('companion.contextEmptyTitle')}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
              {t('companion.attachmentsEmptyBody')}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
