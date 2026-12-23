'use client'

import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react'
import { Button } from '@/components/Button'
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

function PromptList({ prompts }: { prompts: string[] }) {
  return (
    <ul className="space-y-3">
      {prompts.map((prompt) => (
        <li key={prompt} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{prompt}</span>
        </li>
      ))}
    </ul>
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

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_288px]">
      <section aria-labelledby={titleId} className="min-w-0">
        <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-strong">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {t('stage.eyebrow', { current: index + 1, total: STAGE_ORDER.length })}
        </p>
        <h1
          id={titleId}
          tabIndex={-1}
          className="mt-3 text-balance text-3xl leading-[1.08] outline-none sm:text-4xl"
        >
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-6 rounded-2xl border border-border bg-surface-muted p-4 xl:hidden">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-strong">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {t('stage.promptsTitle')}
          </p>
          <div className="mt-3">
            <PromptList prompts={prompts} />
          </div>
        </div>

        <div className="mt-8 space-y-6">{children}</div>

        <div className="mt-8 flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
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
              <p className="text-xs leading-relaxed text-muted-foreground" aria-live="polite">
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
        <div className="sticky top-8 rounded-2xl border border-border bg-surface p-5 shadow-soft">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-strong">
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            {t('stage.promptsTitle')}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{t('stage.promptsHelp')}</p>
          <div className="mt-4">
            <PromptList prompts={prompts} />
          </div>
        </div>
      </aside>
    </div>
  )
}
