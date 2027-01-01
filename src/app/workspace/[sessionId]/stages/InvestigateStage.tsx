'use client'

import { useState, type ReactNode } from 'react'
import { Info } from 'lucide-react'
import { Switch } from '@/components/Switch'
import { StageFrame } from '@/components/stage/StageFrame'
import { ListEditor } from '@/components/stage/ListEditor'
import { NotesEditor } from '@/components/stage/NotesEditor'
import { SourceListEditor } from '@/components/stage/SourceListEditor'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { canCompleteInvestigate } from '@/lib/stage-validation'
import { type LearningSession, type ResearchNote, type Source } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface InvestigateStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['investigate']>) => void
  onComplete: () => void
}

function StageSection({
  headingId,
  title,
  help,
  children,
}: {
  headingId: string
  title: string
  help: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={headingId} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={headingId} className="font-serif text-[1.5rem] leading-tight text-foreground">
          {title}
        </h2>
      </div>
      <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{help}</p>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default function InvestigateStage({ session, onUpdate, onComplete }: InvestigateStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const [questions, setQuestions] = useState<string[]>(session.investigate.investigableQuestions ?? [])
  const [sources, setSources] = useState<Source[]>(session.investigate.sources ?? [])
  const [notes, setNotes] = useState<ResearchNote[]>(session.investigate.notes ?? [])
  const hasSavedSource = (session.investigate.sources ?? []).some(
    (source) => Boolean(source.title?.trim() || source.url?.trim())
  )
  const [noRelevantSourcesFound, setNoRelevantSourcesFound] = useState(
    !hasSavedSource && (session.investigate.noRelevantSourcesFound ?? false)
  )

  const isValid = canCompleteInvestigate({
    sources,
    noRelevantSourcesFound,
    questions,
    notes,
  })
  const previousStage = getPreviousStage('investigate')

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <StageFrame
      stage="investigate"
      title={t('investigate.title')}
      description={t('investigate.description')}
      prompts={tList('investigate.prompts')}
      hint={t('investigate.hint')}
      continueDisabled={!isValid}
      onBack={previousStage ? () => setCurrentStage(previousStage) : undefined}
      onContinue={handleContinue}
    >
      <div className="space-y-7">
        <StageSection
          headingId="investigate-questions-heading"
          title={t('investigate.questions')}
          help={t('investigate.questionsHelp')}
        >
          <ListEditor
            items={questions}
            onChange={(items) => {
              setQuestions(items)
              onUpdate({ investigableQuestions: items })
            }}
            placeholder={t('investigate.questionsPlaceholder')}
            addLabel={t('common.add')}
            itemLabel={t('investigate.questions')}
          />
        </StageSection>

        <StageSection
          headingId="investigate-sources-heading"
          title={t('investigate.sources')}
          help={t('investigate.sourcesHelp')}
        >
          <p className="mb-4 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
            <span>{t('investigate.manualNote')}</span>
          </p>
          <SourceListEditor
            sources={sources}
            onChange={(nextSources) => {
              setSources(nextSources)
              const hasSource = nextSources.some(
                (source) => Boolean(source.title?.trim() || source.url?.trim())
              )
              if (hasSource && noRelevantSourcesFound) {
                setNoRelevantSourcesFound(false)
                onUpdate({ sources: nextSources, noRelevantSourcesFound: false })
                return
              }
              onUpdate({ sources: nextSources })
            }}
          />
          {!sources.some((source) => Boolean(source.title?.trim() || source.url?.trim())) ? (
            <Switch
              className="mt-4 rounded-xl border border-border px-4"
              checked={noRelevantSourcesFound}
              onChange={(checked) => {
                setNoRelevantSourcesFound(checked)
                onUpdate({ noRelevantSourcesFound: checked })
              }}
              label={t('investigate.noSourcesFound')}
              description={t('investigate.noSourcesFoundHelp')}
            />
          ) : null}
        </StageSection>

        <StageSection
          headingId="investigate-notes-heading"
          title={t('investigate.notes')}
          help={t('investigate.notesHelp')}
        >
          <NotesEditor
            notes={notes}
            onChange={(nextNotes) => {
              setNotes(nextNotes)
              onUpdate({ notes: nextNotes })
            }}
          />
        </StageSection>
      </div>
    </StageFrame>
  )
}
