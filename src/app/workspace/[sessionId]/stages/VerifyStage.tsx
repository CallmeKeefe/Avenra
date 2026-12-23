'use client'

import { useId, useState } from 'react'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { ListEditor } from '@/components/stage/ListEditor'
import { StageFrame } from '@/components/stage/StageFrame'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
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

  const isValid = Boolean(
    claimLabel && justification.trim() && sourcesVerified.some((source) => source.trim())
  )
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
      <div>
        <label htmlFor={`${baseId}-claim`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('verify.claim')}
        </label>
        <Input
          id={`${baseId}-claim`}
          value={claim}
          onChange={(event) => {
            setClaim(event.target.value)
            onUpdate({ claim: event.target.value })
          }}
          placeholder={t('verify.claimPlaceholder')}
        />
      </div>

      <div>
        <h2 id={labelHeadingId} className="text-sm font-medium text-foreground">
          {t('verify.label')}
        </h2>
        <p id={labelHintId} className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('verify.labelHint')}
        </p>
        <EvidenceLabelPicker
          value={claimLabel}
          onChange={(label) => {
            setClaimLabel(label)
            onUpdate({ claimLabel: label })
          }}
          labelId={labelHeadingId}
          describedBy={labelHintId}
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-justification`} className="mb-1.5 block text-sm font-medium text-foreground">
          {t('verify.justify')}
        </label>
        <Textarea
          id={`${baseId}-justification`}
          value={justification}
          onChange={(event) => {
            setJustification(event.target.value)
            onUpdate({ justification: event.target.value })
          }}
          placeholder={t('verify.justifyPlaceholder')}
          rows={4}
        />
      </div>

      <div>
        <h2 className="text-sm font-medium text-foreground">{t('verify.sourcesVerified')}</h2>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('verify.sourcesVerifiedHelp')}
        </p>
        <ListEditor
          items={sourcesVerified}
          onChange={(items) => {
            setSourcesVerified(items)
            onUpdate({ sourcesVerified: items })
          }}
          placeholder={t('verify.sourcesVerifiedPlaceholder')}
          addLabel={t('verify.addSourceVerified')}
          itemLabel={t('verify.sourcesVerified')}
        />
      </div>
    </StageFrame>
  )
}
