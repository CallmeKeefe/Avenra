'use client'

import { useId } from 'react'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Field } from '@/components/Field'
import { Textarea } from '@/components/Textarea'
import { ListEditor } from '@/components/stage/ListEditor'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import { POSITION_SHIFTS, type ReflectStage } from '@/types/session'

interface ReflectionFormProps {
  reflect: ReflectStage
  onUpdate: (updates: Partial<ReflectStage>) => void
  /** Context-sensitive transfer prompt shown above the optional transfer answer. */
  transferPrompt?: string
}

export function ReflectionForm({ reflect, onUpdate, transferPrompt }: ReflectionFormProps) {
  const { t } = useTranslation()
  const baseId = useId()

  const finalPositionId = `${baseId}-final-position`
  const finalRationaleId = `${baseId}-final-rationale`
  const confidenceId = `${baseId}-final-confidence`
  const confidenceHintId = `${baseId}-final-confidence-hint`
  const positionShiftHelpId = `${baseId}-position-shift-help`
  const decisiveEvidenceId = `${baseId}-decisive-evidence`
  const remainingUncertaintyId = `${baseId}-remaining-uncertainty`
  const transferResponseId = `${baseId}-transfer-response`
  const transferSafetyCheckId = `${baseId}-transfer-safety-check`
  const transferOutcomeId = `${baseId}-transfer-outcome`
  const transferAdjustmentId = `${baseId}-transfer-adjustment`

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

          <fieldset>
            <legend className="text-[13px] font-semibold text-foreground">
              {t('reflect.positionShift')}
            </legend>
            <p id={positionShiftHelpId} className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
              {t('reflect.positionShiftHelp')}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-describedby={positionShiftHelpId}>
              {POSITION_SHIFTS.map((option) => {
                const checked = reflect.positionShift === option
                const optionId = `${baseId}-position-shift-${option}`
                return (
                  <label
                    key={option}
                    htmlFor={optionId}
                    className={cn(
                      'flex cursor-pointer items-start gap-2.5 rounded-[12px] border px-3.5 py-3 text-[13px] font-medium leading-snug transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background',
                      checked
                        ? 'border-accent bg-violet-tint text-accent-strong'
                        : 'border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted'
                    )}
                  >
                    <input
                      id={optionId}
                      type="radio"
                      name={`${baseId}-position-shift`}
                      value={option}
                      checked={checked}
                      onChange={() => onUpdate({ positionShift: option })}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--accent))]"
                    />
                    <span>{t(`ledger.positionShift.${option}`)}</span>
                  </label>
                )
              })}
            </div>
            {reflect.positionShift ? (
              <button
                type="button"
                onClick={() => onUpdate({ positionShift: undefined })}
                className="mt-2.5 rounded-sm text-[12px] font-medium text-muted-foreground underline underline-offset-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t('reflect.positionShiftClear')}
              </button>
            ) : null}
          </fieldset>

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
          <Field
            label={t('reflect.transferResponse')}
            htmlFor={transferResponseId}
            help={t('reflect.transferResponseHelp')}
            optional={t('common.optional')}
          >
            {transferPrompt ? (
              <div className="mb-3 rounded-[12px] border border-border bg-surface p-3.5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  {t('ledger.transfer.promptLabel')}
                  <span className="ml-2 font-normal normal-case tracking-normal">
                    · {t('ledger.transfer.promptNote')}
                  </span>
                </p>
                <p className="mt-1.5 text-pretty font-serif text-[1.15rem] leading-snug text-foreground">
                  {transferPrompt}
                </p>
              </div>
            ) : null}
            <Textarea
              id={transferResponseId}
              ruled
              value={reflect.transferResponse ?? ''}
              onChange={(event) => onUpdate({ transferResponse: event.target.value })}
              placeholder={t('reflect.transferResponsePlaceholder')}
              rows={3}
            />
          </Field>

          <Field label={t('reflect.transferOpportunities')} help={t('reflect.transferOpportunitiesHelp')} optional={t('common.optional')}>
            <ListEditor
              items={reflect.transferOpportunities ?? []}
              onChange={(items) => onUpdate({ transferOpportunities: items })}
              placeholder={t('reflect.transferOpportunitiesPlaceholder')}
              addLabel={t('reflect.addItem')}
              itemLabel={t('reflect.transferOpportunities')}
            />
          </Field>

          <Field
            label={t('reflect.transferSafetyCheck')}
            htmlFor={transferSafetyCheckId}
            help={t('reflect.transferSafetyCheckHelp')}
            optional={t('common.optional')}
          >
            <Textarea
              id={transferSafetyCheckId}
              ruled
              value={reflect.transferSafetyCheck ?? ''}
              onChange={(event) => onUpdate({ transferSafetyCheck: event.target.value })}
              placeholder={t('reflect.transferSafetyCheckPlaceholder')}
              rows={2}
            />
          </Field>

          <Field
            label={t('reflect.transferOutcome')}
            htmlFor={transferOutcomeId}
            help={t('reflect.transferOutcomeHelp')}
            optional={t('common.optional')}
          >
            <Textarea
              id={transferOutcomeId}
              ruled
              value={reflect.transferOutcome ?? ''}
              onChange={(event) => onUpdate({ transferOutcome: event.target.value })}
              placeholder={t('reflect.transferOutcomePlaceholder')}
              rows={2}
            />
          </Field>

          <Field
            label={t('reflect.transferAdjustment')}
            htmlFor={transferAdjustmentId}
            help={t('reflect.transferAdjustmentHelp')}
            optional={t('common.optional')}
          >
            <Textarea
              id={transferAdjustmentId}
              ruled
              value={reflect.transferAdjustment ?? ''}
              onChange={(event) => onUpdate({ transferAdjustment: event.target.value })}
              placeholder={t('reflect.transferAdjustmentPlaceholder')}
              rows={2}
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
