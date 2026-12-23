'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'
import { StageFrame } from '@/components/stage/StageFrame'
import { ListEditor } from '@/components/stage/ListEditor'
import { NotesEditor } from '@/components/stage/NotesEditor'
import { SourceListEditor } from '@/components/stage/SourceListEditor'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getPreviousStage } from '@/lib/session-utils'
import { type LearningSession, type ResearchNote, type Source } from '@/types/session'
import { useWorkspace } from '../WorkspaceContext'

interface InvestigateStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['investigate']>) => void
  onComplete: () => void
}

export default function InvestigateStage({ session, onUpdate, onComplete }: InvestigateStageProps) {
  const { t, tList } = useTranslation()
  const { setCurrentStage } = useWorkspace()
  const [questions, setQuestions] = useState<string[]>(session.investigate.investigableQuestions ?? [])
  const [sources, setSources] = useState<Source[]>(session.investigate.sources ?? [])
  const [notes, setNotes] = useState<ResearchNote[]>(session.investigate.notes ?? [])

  const isValid = sources.some(
    (source) => Boolean(source.title?.trim() || source.url?.trim())
  )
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
      <section aria-labelledby="investigate-questions-heading">
        <h2 id="investigate-questions-heading" className="font-serif text-xl text-foreground">
          {t('investigate.questions')}
        </h2>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('investigate.questionsHelp')}
        </p>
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
      </section>

      <section aria-labelledby="investigate-sources-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="investigate-sources-heading" className="font-serif text-xl text-foreground">
            {t('investigate.sources')}
          </h2>
        </div>
        <p className="mt-1 mb-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t('investigate.sourcesHelp')}
        </p>
        <p className="mb-4 flex items-start gap-2 rounded-xl border border-border bg-surface-muted px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
          <span>{t('investigate.manualNote')}</span>
        </p>
        <SourceListEditor
          sources={sources}
          onChange={(nextSources) => {
            setSources(nextSources)
            onUpdate({ sources: nextSources })
          }}
        />
      </section>

      <section aria-labelledby="investigate-notes-heading">
        <h2 id="investigate-notes-heading" className="font-serif text-xl text-foreground">
          {t('investigate.notes')}
        </h2>
        <p className="mt-1 mb-3 text-sm leading-relaxed text-muted-foreground">
          {t('investigate.notesHelp')}
        </p>
        <NotesEditor
          notes={notes}
          onChange={(nextNotes) => {
            setNotes(nextNotes)
            onUpdate({ notes: nextNotes })
          }}
        />
      </section>
    </StageFrame>
  )
}
