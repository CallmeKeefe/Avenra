'use client'

import { useId } from 'react'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Field } from '@/components/Field'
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
    <div className="overflow-hidden rounded-[18px] border border-border bg-surface shadow-paper">
      <section className="p-5 sm:p-7">
        <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">
          {t('reflect.sectionPosition')}
        </h2>

        <div className="mt-5 grid gap-6">
          <Field label={t('reflect.finalPosition')} htmlFor={finalPositionId}>
            <Textarea
              id={finalPositionId}
              ruled
              value={reflect.finalPosition ?? ''}
              onChange={(event) => onUpdate({ finalPosition: event.target.value })}
              placeholder={t('reflect.finalPositionPlaceholder')}
              rows={3}
            />
          </Field>

          <Field label={t('reflect.finalRationale')} htmlFor={finalRationaleId}>
            <Textarea
              id={finalRationaleId}
              ruled
              value={reflect.finalRationale ?? ''}
              onChange={(event) => onUpdate({ finalRationale: event.target.value })}
              placeholder={t('reflect.finalRationalePlaceholder')}
              rows={3}
            />
          </Field>

          <div>
            <label htmlFor={confidenceId} className="mb-2 block text-[13px] font-semibold text-foreground">
              {t('reflect.finalConfidence')}
            </label>
            <ConfidenceSelector
              id={confidenceId}
              describedBy={confidenceHintId}
              value={reflect.finalConfidence}
              onChange={(value) => onUpdate({ finalConfidence: value })}
            />
            <p id={confidenceHintId} className="mt-2 text-[12.5px] text-muted-foreground">
              {t('think.confidenceHint')}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border p-5 sm:p-7">
        <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">
          {t('reflect.sectionChanged')}
        </h2>

        <div className="mt-5 grid gap-6">
          <Field label={t('reflect.keyInsights')} help={t('reflect.keyInsightsHelp')}>
            <ListEditor
              items={reflect.keyInsights ?? []}
              onChange={(items) => onUpdate({ keyInsights: items })}
              placeholder={t('reflect.keyInsightsPlaceholder')}
              addLabel={t('reflect.addItem')}
              itemLabel={t('reflect.keyInsights')}
            />
          </Field>

          <Field label={t('reflect.assumptionsChanged')} help={t('reflect.assumptionsChangedHelp')}>
            <ListEditor
              items={reflect.assumptionsChanged ?? []}
              onChange={(items) => onUpdate({ assumptionsChanged: items })}
              placeholder={t('reflect.assumptionsChangedPlaceholder')}
              addLabel={t('reflect.addItem')}
              itemLabel={t('reflect.assumptionsChanged')}
            />
          </Field>

          <Field label={t('reflect.decisiveEvidence')} htmlFor={decisiveEvidenceId}>
            <Textarea
              id={decisiveEvidenceId}
              ruled
              value={reflect.decisiveEvidence ?? ''}
              onChange={(event) => onUpdate({ decisiveEvidence: event.target.value })}
              placeholder={t('reflect.decisiveEvidencePlaceholder')}
              rows={3}
            />
          </Field>

          <Field label={t('reflect.remainingUncertainty')} htmlFor={remainingUncertaintyId}>
            <Textarea
              id={remainingUncertaintyId}
              ruled
              value={reflect.remainingUncertainty ?? ''}
              onChange={(event) => onUpdate({ remainingUncertainty: event.target.value })}
              placeholder={t('reflect.remainingUncertaintyPlaceholder')}
              rows={3}
            />
          </Field>
        </div>
      </section>

      <section className="border-t border-border bg-violet-tint/40 p-5 sm:p-7">
        <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">
          {t('reflect.sectionForward')}
        </h2>

        <div className="mt-5 grid gap-6">
          <Field label={t('reflect.transferOpportunities')} help={t('reflect.transferOpportunitiesHelp')}>
            <ListEditor
              items={reflect.transferOpportunities ?? []}
              onChange={(items) => onUpdate({ transferOpportunities: items })}
              placeholder={t('reflect.transferOpportunitiesPlaceholder')}
              addLabel={t('reflect.addItem')}
              itemLabel={t('reflect.transferOpportunities')}
            />
          </Field>

          <Field label={t('reflect.nextQuestions')} help={t('reflect.nextQuestionsHelp')}>
            <ListEditor
              items={reflect.nextQuestions ?? []}
              onChange={(items) => onUpdate({ nextQuestions: items })}
              placeholder={t('reflect.nextQuestionsPlaceholder')}
              addLabel={t('reflect.addItem')}
              itemLabel={t('reflect.nextQuestions')}
            />
          </Field>
        </div>
      </section>
    </div>
  )
}
