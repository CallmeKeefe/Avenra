'use client'

import { useId, useState } from 'react'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { Switch } from '@/components/Switch'
import { ListEditor } from '@/components/stage/ListEditor'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { canCompleteVerify } from '@/lib/stage-validation'
import { type EvidenceLabel, type LearningSession } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface VerifyStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['verify']>) => void
  onComplete: () => void
}

export default function VerifyStage({ session, onUpdate, onComplete }: VerifyStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const baseId = useId()
  const [claim, setClaim] = useState(session.verify.claim ?? session.encounter.claim ?? '')
  const [claimLabel, setClaimLabel] = useState<EvidenceLabel | undefined>(session.verify.claimLabel)
  const [justification, setJustification] = useState(session.verify.justification ?? '')
  const [sourcesVerified, setSourcesVerified] = useState<string[]>(session.verify.sourcesVerified ?? [])
  const hasSavedVerifiedSource = (session.verify.sourcesVerified ?? []).some((source) => source.trim())
  const [noSourcesVerified, setNoSourcesVerified] = useState(
    !hasSavedVerifiedSource && (session.verify.noSourcesVerified ?? false)
  )

  const isValid = canCompleteVerify({
    claimLabel,
    justification,
    sourcesVerified,
    noSourcesVerified,
  })
  const previousStage = getPreviousStage('verify')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  const labelHeadingId = `${baseId}-label`
  const labelHintId = `${baseId}-label-hint`

  return (
    <StageFrame
      stage="verify"
      title={t('verify.title')}
      description={t('verify.description')}
      prompts={tList('verify.prompts')}
      hint={t('verify.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <Field label={t('verify.claim')} htmlFor={`${baseId}-claim`}>
        <Input
          id={`${baseId}-claim`}
          value={claim}
          onChange={(event) => {
            setClaim(event.target.value)
            onUpdate({ claim: event.target.value })
          }}
          placeholder={t('verify.claimPlaceholder')}
        />
      </Field>

      <div className="border-t border-border pt-6 first:border-t-0 first:pt-0">
        <h2 id={labelHeadingId} className="text-[13px] font-semibold text-foreground">
          {t('verify.label')}
        </h2>
        <p id={labelHintId} className="mt-1.5 mb-3 max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
          {t('verify.labelHint')}
        </p>
        <EvidenceLabelPicker
          value={claimLabel}
          onChange={(label) => {
            setClaimLabel(label)
            if (label !== 'Insufficient Evidence' && noSourcesVerified) {
              setNoSourcesVerified(false)
              onUpdate({ claimLabel: label, noSourcesVerified: false })
              return
            }
            onUpdate({ claimLabel: label })
          }}
          labelId={labelHeadingId}
          describedBy={labelHintId}
        />
      </div>

      <Field label={t('verify.justify')} htmlFor={`${baseId}-justification`}>
        <Textarea
          id={`${baseId}-justification`}
          ruled
          value={justification}
          onChange={(event) => {
            setJustification(event.target.value)
            onUpdate({ justification: event.target.value })
          }}
          placeholder={t('verify.justifyPlaceholder')}
          rows={4}
        />
      </Field>

      <div className="border-t border-border pt-6">
        <h2 className="text-[13px] font-semibold text-foreground">{t('verify.sourcesVerified')}</h2>
        <p className="mt-1.5 mb-3 max-w-2xl text-[12.5px] leading-relaxed text-muted-foreground">
          {t('verify.sourcesVerifiedHelp')}
        </p>
        <ListEditor
          items={sourcesVerified}
          onChange={(items) => {
            setSourcesVerified(items)
            const hasVerifiedSource = items.some((source) => source.trim())
            if (hasVerifiedSource && noSourcesVerified) {
              setNoSourcesVerified(false)
              onUpdate({ sourcesVerified: items, noSourcesVerified: false })
              return
            }
            onUpdate({ sourcesVerified: items })
          }}
          placeholder={t('verify.sourcesVerifiedPlaceholder')}
          addLabel={t('verify.addSourceVerified')}
          itemLabel={t('verify.sourcesVerified')}
        />
        {claimLabel === 'Insufficient Evidence' && !sourcesVerified.some((source) => source.trim()) ? (
          <Switch
            className="mt-4 rounded-xl border border-border px-4"
            checked={noSourcesVerified}
            onChange={(checked) => {
              setNoSourcesVerified(checked)
              onUpdate({ noSourcesVerified: checked })
            }}
            label={t('verify.noSourcesVerified')}
            description={t('verify.noSourcesVerifiedHelp')}
          />
        ) : null}
      </div>
    </StageFrame>
  )
}
