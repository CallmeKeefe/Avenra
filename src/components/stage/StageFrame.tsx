'use client'

import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, PenLine } from 'lucide-react'
import { Button } from '@/components/Button'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getStageIndex } from '@/lib/session-utils'
import { STAGE_ORDER, type StageId } from '@/types/session'

interface StageFrameProps {
  stage: StageId
  title: string
  description: string
  prompts: string[]
  hint?: string
  continueDisabled?: boolean
  continueLabel?: string
  onBack?: () => void
  onContinue: () => void
  isFinal?: boolean
  children: ReactNode
}

function PromptList({ prompts, tone }: { prompts: string[]; tone: string }) {
  return (
    <ol className="space-y-3.5">
      {prompts.map((prompt) => (
        <li key={prompt} className="flex gap-3 text-[14px] leading-relaxed text-foreground">
          <span
            className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ backgroundColor: tone }}
            aria-hidden="true"
          />
          <span>{prompt}</span>
        </li>
      ))}
    </ol>
  )
}

export function StageFrame({
  stage,
  title,
  description,
  prompts,
  hint,
  continueDisabled = false,
  continueLabel,
  onBack,
  onContinue,
  isFinal = false,
  children,
}: StageFrameProps) {
  const { t } = useTranslation()
  const index = getStageIndex(stage)
  const titleId = `stage-title-${stage}`
  const tone = STAGE_TONE[stage].color

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_288px] xl:gap-14">
      <section aria-labelledby={titleId} className="min-w-0 fade-in">
        <header className="relative border-b border-border pb-7">
          <div className="flex items-start justify-between gap-6">
            <div className="min-w-0">
              <p
                className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: tone }}
              >
                <span className="h-px w-6" style={{ backgroundColor: tone }} aria-hidden="true" />
                {t('stage.eyebrow', { current: index + 1, total: STAGE_ORDER.length })}
              </p>
              <h1
                id={titleId}
                tabIndex={-1}
                className="mt-3 text-balance text-[2.35rem] leading-[0.98] outline-none sm:text-[3.1rem] lg:text-[3.5rem]"
              >
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-[16.5px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="hidden shrink-0 select-none font-serif text-[5.2rem] leading-[0.8] tabular-nums opacity-25 lg:block"
              style={{ color: tone }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </header>

        <details className="group mt-7 rounded-[14px] border border-border bg-surface xl:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[14px] px-4 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              <PenLine className="h-3.5 w-3.5" style={{ color: tone }} aria-hidden="true" />
              {t('stage.promptsTitle')}
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-border px-4 pb-4 pt-3.5">
            <p className="mb-3 text-[12.5px] leading-relaxed text-muted-foreground">
              {t('stage.promptsHelp')}
            </p>
            <PromptList prompts={prompts} tone={tone} />
          </div>
        </details>

        <div className="mt-8 space-y-8">{children}</div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            {onBack ? (
              <Button variant="ghost" onClick={onBack}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t('stage.back')}
              </Button>
            ) : null}
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            {continueDisabled && hint ? (
              <p className="text-[12.5px] leading-relaxed text-muted-foreground" aria-live="polite">
                {hint}
              </p>
            ) : null}
            <Button size="lg" onClick={onContinue} disabled={continueDisabled} className="w-full sm:w-auto">
              {continueLabel ?? (isFinal ? t('stage.finish') : t('stage.continue'))}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      <aside className="hidden xl:block" aria-label={t('stage.promptsTitle')}>
        <div className="sticky top-9">
          <div className="overflow-hidden rounded-[16px] border border-border bg-surface shadow-paper">
            <span aria-hidden="true" className="block h-[3px]" style={{ backgroundColor: tone }} />
            <div className="p-5">
              <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <PenLine className="h-3.5 w-3.5" style={{ color: tone }} aria-hidden="true" />
                {t('stage.promptsTitle')}
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                {t('stage.promptsHelp')}
              </p>
              <div className="mt-4">
                <PromptList prompts={prompts} tone={tone} />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}
