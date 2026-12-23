'use client'

import { useId } from 'react'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Textarea } from '@/components/Textarea'
import { ListEditor } from '@/components/stage/ListEditor'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { ReflectStage } from '@/types/session'

interface ReflectionFormProps {
  reflect: ReflectStage
  onUpdate: (updates: Partial<ReflectStage>) => void
}

export function ReflectionForm({ reflect, onUpdate }: ReflectionFormProps) {
  const { t } = useTranslation()
  const baseId = useId()

  const finalPositionId = `${baseId}-final-position`
  const finalRationaleId = `${baseId}-final-rationale`
  const confidenceId = `${baseId}-final-confidence`
  const confidenceHintId = `${baseId}-final-confidence-hint`
  const decisiveEvidenceId = `${baseId}-decisive-evidence`
  const remainingUncertaintyId = `${baseId}-remaining-uncertainty`

  return (
    <div className="space-y-6">
      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
        <h2 className="font-serif text-2xl text-foreground">{t('reflect.sectionPosition')}</h2>

        <div>
          <label htmlFor={finalPositionId} className="mb-1.5 block text-sm font-medium text-foreground">
            {t('reflect.finalPosition')}
          </label>
          <Textarea
            id={finalPositionId}
            value={reflect.finalPosition ?? ''}
            onChange={(event) => onUpdate({ finalPosition: event.target.value })}
            placeholder={t('reflect.finalPositionPlaceholder')}
            rows={3}
          />
        </div>

        <div>
          <label htmlFor={finalRationaleId} className="mb-1.5 block text-sm font-medium text-foreground">
            {t('reflect.finalRationale')}
          </label>
          <Textarea
            id={finalRationaleId}
            value={reflect.finalRationale ?? ''}
            onChange={(event) => onUpdate({ finalRationale: event.target.value })}
            placeholder={t('reflect.finalRationalePlaceholder')}
            rows={3}
          />
        </div>

        <div>
          <label htmlFor={confidenceId} className="mb-1.5 block text-sm font-medium text-foreground">
            {t('reflect.finalConfidence')}
          </label>
          <ConfidenceSelector
            id={confidenceId}
            describedBy={confidenceHintId}
            value={reflect.finalConfidence}
            onChange={(value) => onUpdate({ finalConfidence: value })}
          />
          <p id={confidenceHintId} className="mt-2 text-xs text-muted-foreground">
            {t('think.confidenceHint')}
          </p>
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
        <h2 className="font-serif text-2xl text-foreground">{t('reflect.sectionChanged')}</h2>

        <FieldBlock label={t('reflect.keyInsights')} help={t('reflect.keyInsightsHelp')}>
          <ListEditor
            items={reflect.keyInsights ?? []}
            onChange={(items) => onUpdate({ keyInsights: items })}
            placeholder={t('reflect.keyInsightsPlaceholder')}
            addLabel={t('reflect.addItem')}
            itemLabel={t('reflect.keyInsights')}
          />
        </FieldBlock>

        <FieldBlock label={t('reflect.assumptionsChanged')} help={t('reflect.assumptionsChangedHelp')}>
          <ListEditor
            items={reflect.assumptionsChanged ?? []}
            onChange={(items) => onUpdate({ assumptionsChanged: items })}
            placeholder={t('reflect.assumptionsChangedPlaceholder')}
            addLabel={t('reflect.addItem')}
            itemLabel={t('reflect.assumptionsChanged')}
          />
        </FieldBlock>

        <div>
          <label htmlFor={decisiveEvidenceId} className="mb-1.5 block text-sm font-medium text-foreground">
            {t('reflect.decisiveEvidence')}
          </label>
          <Textarea
            id={decisiveEvidenceId}
            value={reflect.decisiveEvidence ?? ''}
            onChange={(event) => onUpdate({ decisiveEvidence: event.target.value })}
            placeholder={t('reflect.decisiveEvidencePlaceholder')}
            rows={3}
          />
        </div>

        <div>
          <label
            htmlFor={remainingUncertaintyId}
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {t('reflect.remainingUncertainty')}
          </label>
          <Textarea
            id={remainingUncertaintyId}
            value={reflect.remainingUncertainty ?? ''}
            onChange={(event) => onUpdate({ remainingUncertainty: event.target.value })}
            placeholder={t('reflect.remainingUncertaintyPlaceholder')}
            rows={3}
          />
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6">
        <h2 className="font-serif text-2xl text-foreground">{t('reflect.sectionForward')}</h2>

        <FieldBlock label={t('reflect.transferOpportunities')} help={t('reflect.transferOpportunitiesHelp')}>
          <ListEditor
            items={reflect.transferOpportunities ?? []}
            onChange={(items) => onUpdate({ transferOpportunities: items })}
            placeholder={t('reflect.transferOpportunitiesPlaceholder')}
            addLabel={t('reflect.addItem')}
            itemLabel={t('reflect.transferOpportunities')}
          />
        </FieldBlock>

        <FieldBlock label={t('reflect.nextQuestions')} help={t('reflect.nextQuestionsHelp')}>
          <ListEditor
            items={reflect.nextQuestions ?? []}
            onChange={(items) => onUpdate({ nextQuestions: items })}
            placeholder={t('reflect.nextQuestionsPlaceholder')}
            addLabel={t('reflect.addItem')}
            itemLabel={t('reflect.nextQuestions')}
          />
        </FieldBlock>
      </section>
    </div>
  )
}

function FieldBlock({
  label,
  help,
  children,
}: {
  label: string
  help?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h3 className="text-sm font-medium text-foreground">{label}</h3>
      {help ? <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{help}</p> : null}
      <div className="mt-2.5">{children}</div>
    </div>
  )
}
