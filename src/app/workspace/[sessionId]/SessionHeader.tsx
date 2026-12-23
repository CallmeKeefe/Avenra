'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle } from '@/lib/session-utils'
import { cn } from '@/lib/utils'
import { STAGE_ORDER, type LearningSession } from '@/types/session'
import { useWorkspace } from './WorkspaceContext'

interface SessionHeaderProps {
  session: LearningSession
}

export default function SessionHeader({ session }: SessionHeaderProps) {
  const { t } = useTranslation()
  const { currentStage, setCurrentStage } = useWorkspace()
  const currentIndex = STAGE_ORDER.indexOf(currentStage)
  const progressPercent = ((currentIndex + 1) / STAGE_ORDER.length) * 100
  const title = getSessionDisplayTitle(session)
  const stageProgressText = t('common.stageOf', {
    current: currentIndex + 1,
    total: STAGE_ORDER.length,
  })

  return (
    <header className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('navigation.overview')}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {session.completed ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[hsl(var(--evidence-supported-border))] bg-teal-tint px-2.5 py-1 text-xs font-medium text-teal">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('common.completed')}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            {t('common.temporary')}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-strong">
            {t('thinkPage.eyebrow')}
          </p>
          <p className="mt-1 max-w-2xl break-words font-serif text-2xl leading-snug text-foreground sm:text-3xl">
            {title}
          </p>
        </div>
        <p className="shrink-0 text-sm text-muted-foreground" aria-live="polite">
          {stageProgressText}
        </p>
      </div>

      <div>
        <div
          role="progressbar"
          aria-label={stageProgressText}
          aria-valuemin={1}
          aria-valuemax={STAGE_ORDER.length}
          aria-valuenow={currentIndex + 1}
          aria-valuetext={stageProgressText}
          className="h-1.5 w-full overflow-hidden rounded-full bg-border"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <nav aria-label={t('stage.journeyNav')} className="-mx-4 mt-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <ol className="flex min-w-max items-center gap-1.5">
            {STAGE_ORDER.map((stage, index) => {
              const active = stage === currentStage
              return (
                <li key={stage}>
                  <button
                    type="button"
                    onClick={() => setCurrentStage(stage)}
                    aria-current={active ? 'step' : undefined}
                    aria-label={t('stage.goTo', { stage: t(`stages.${stage}`) })}
                    className={cn(
                      'flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      active
                        ? 'border-accent bg-accent text-accent-foreground shadow-soft'
                        : 'border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-medium',
                        active
                          ? 'bg-accent-foreground text-accent'
                          : 'bg-surface-muted text-muted-foreground'
                      )}
                    >
                      {index + 1}
                    </span>
                    <span className="whitespace-nowrap">{t(`stages.${stage}`)}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>
      </div>
    </header>
  )
}
