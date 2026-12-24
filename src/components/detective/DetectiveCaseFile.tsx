'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  ExternalLink,
  FileText,
  ListChecks,
  Search,
} from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Field } from '@/components/Field'
import { Notice } from '@/components/Notice'
import { Textarea } from '@/components/Textarea'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { createSession, updateSession } from '@/lib/db'
import { EVIDENCE_LABEL_CLASS } from '@/lib/evidence'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { FeatureText } from '@/lib/i18n/feature-text'
import {
  TECHNIQUES,
  buildDetectiveSessionUpdate,
  createEmptyDetectiveDraft,
  formatCaseExport,
  getDetectiveSource,
  type DetectiveCase,
  type DetectiveCaseDraft,
} from '@/lib/media-detective'
import { cn } from '@/lib/utils'

interface DetectiveCaseFileProps {
  caseItem: DetectiveCase
  copy: FeatureText['detective']
  difficultyLabel: string
  existingSessionId?: string
  onBack: () => void
  onSaved: () => void
}

function techniqueOptionsFor(caseItem: DetectiveCase): string[] {
  const answerIds = caseItem.techniquesAtWork.map((item) => item.techniqueId)
  const extras = TECHNIQUES.map((technique) => technique.id).filter((id) => !answerIds.includes(id))
  const selected = new Set([...answerIds, ...extras.slice(0, Math.max(0, 7 - answerIds.length))])
  return TECHNIQUES.filter((technique) => selected.has(technique.id)).map((technique) => technique.id)
}

export function DetectiveCaseFile({
  caseItem,
  copy,
  difficultyLabel,
  existingSessionId,
  onBack,
  onSaved,
}: DetectiveCaseFileProps) {
  const { t } = useTranslation()
  const [draft, setDraft] = useState<DetectiveCaseDraft>(() => createEmptyDetectiveDraft())
  const [revealed, setRevealed] = useState<string[]>([])
  const [techniquesChecked, setTechniquesChecked] = useState(false)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveHint, setSaveHint] = useState<string | null>(null)
  const [exportStatus, setExportStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [summaryOpen, setSummaryOpen] = useState(false)

  const optionIds = useMemo(() => techniqueOptionsFor(caseItem), [caseItem])
  const ledgerId = savedId ?? existingSessionId
  const exportText = useMemo(() => formatCaseExport(caseItem, draft), [caseItem, draft])

  const update = <K extends keyof DetectiveCaseDraft>(key: K, value: DetectiveCaseDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const toggleArray = (key: 'checkedSourceIds' | 'selectedTechniqueIds', id: string) => {
    setDraft((current) => {
      const list = current[key]
      return { ...current, [key]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id] }
    })
  }

  const toggleReveal = (id: string) => {
    setRevealed((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const canSave = Boolean(draft.label) && draft.conclusion.trim().length > 0 && draft.reasoning.trim().length > 0
  const saveHintText = !draft.label ? copy.needLabel : copy.needOutcome

  const handleSave = async () => {
    if (!canSave || saving) return
    setSaving(true)
    setSaveHint(null)
    try {
      let id = ledgerId
      if (!id) {
        const created = await createSession({
          title: caseItem.title,
          topic: caseItem.title,
          question: caseItem.investigationQuestion,
          claim: caseItem.focalClaim,
          origin: 'media-detective',
          caseId: caseItem.id,
        })
        id = created.id
      }
      await updateSession(id, buildDetectiveSessionUpdate(caseItem, draft))
      setSavedId(id)
      onSaved()
    } catch (error) {
      console.error('[v0] Could not save Media Detective case to Ledger:', error)
      setSaveHint(copy.needOutcome)
    } finally {
      setSaving(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(exportText)
      setExportStatus('copied')
    } catch {
      setExportStatus('failed')
      setSummaryOpen(true)
    }
  }

  const correctTechniques = caseItem.techniquesAtWork
  const missedTechniques = correctTechniques.filter((item) => !draft.selectedTechniqueIds.includes(item.techniqueId))
  const wrongTechniques = draft.selectedTechniqueIds.filter(
    (id) => !correctTechniques.some((item) => item.techniqueId === id)
  )

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {copy.backToCases}
      </button>

      <header className="mt-5 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="violet" size="sm">
            {copy.caseLabel.replace('{number}', String(caseItem.number))}
          </Badge>
          <Badge variant="outline" size="sm">
            {difficultyLabel}
          </Badge>
        </div>
        <h1 className="mt-4 text-balance font-serif text-[2.1rem] leading-[1.04] text-foreground sm:text-[2.75rem]">
          {caseItem.title}
        </h1>
        <p className="mt-2 font-serif text-[1.15rem] italic text-muted-foreground">{caseItem.subtitle}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/85">{caseItem.premise}</p>
      </header>

      {ledgerId ? (
        <Notice tone="privacy" className="mt-6 max-w-3xl" icon={<CircleCheck className="h-4 w-4" />}>
          <p className="font-semibold text-foreground">{copy.recorded}</p>
          <Link
            href={`/workspace/${ledgerId}#ledger`}
            className="mt-1 inline-flex items-center gap-1 font-medium underline underline-offset-2"
          >
            {copy.openLedger}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Notice>
      ) : existingSessionId ? (
        <Notice tone="privacy" className="mt-6 max-w-3xl" icon={<CircleCheck className="h-4 w-4" />}>
          <p>{copy.existingSession}</p>
          <Link
            href={`/workspace/${existingSessionId}#ledger`}
            className="mt-1 inline-flex items-center gap-1 font-medium underline underline-offset-2"
          >
            {copy.openLedger}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Notice>
      ) : null}

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        <div className="min-w-0 space-y-10">
          <section aria-labelledby="detective-claim-heading" className="rounded-[18px] border border-border bg-surface-muted/50 p-5">
            <h2 id="detective-claim-heading" className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {copy.focalClaim}
            </h2>
            <p className="mt-2 font-serif text-[1.4rem] leading-snug text-foreground">“{caseItem.focalClaim}”</p>
            <h3 className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {copy.whatToCheck}
            </h3>
            <ul className="mt-2.5 space-y-2">
              {caseItem.whatToCheck.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-foreground/85">
                  <Search className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="detective-evidence-heading">
            <h2 id="detective-evidence-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
              {copy.evidenceTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{copy.evidenceHelp}</p>

            <ul className="mt-5 space-y-4">
              {caseItem.evidence.map((card) => {
                const source = getDetectiveSource(card.sourceId)
                const isOpen = revealed.includes(card.id)
                const panelId = `detective-finding-${card.id}`
                return (
                  <li key={card.id}>
                    <article className="rounded-[18px] border border-border bg-surface p-5 shadow-paper">
                      <h3 className="font-serif text-[1.25rem] leading-snug text-foreground">{card.headline}</h3>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        className="mt-3"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleReveal(card.id)}
                      >
                        <Search className="h-3.5 w-3.5" aria-hidden="true" />
                        {isOpen ? copy.hide : copy.reveal}
                      </Button>

                      {isOpen ? (
                        <div id={panelId} className="mt-4 border-t border-border pt-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                              {copy.labelForClaim}
                            </span>
                            <span
                              className={cn(
                                'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold',
                                EVIDENCE_LABEL_CLASS[card.label]
                              )}
                            >
                              {t(`verify.labels.${card.label}.title`)}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[14.5px] leading-relaxed text-foreground/90">{card.finding}</p>
                          {source ? (
                            <div className="mt-3 rounded-[12px] bg-surface-muted/60 p-3.5 text-[12.5px] leading-relaxed text-muted-foreground">
                              <p className="flex items-start gap-2">
                                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                                <span>
                                  {source.authors} ({source.year}). <span className="italic">{source.title}</span>. {source.publisher}.
                                </span>
                              </p>
                              {source.url ? (
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noreferrer noopener"
                                  className="mt-2 inline-flex items-center gap-1 rounded-sm font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  {copy.openSource}
                                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                                </a>
                              ) : null}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  </li>
                )
              })}
            </ul>
          </section>

          <section aria-labelledby="detective-sources-heading">
            <h2 id="detective-sources-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
              {copy.sourcesTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{copy.sourcesHelp}</p>
            <ol className="mt-5 space-y-4">
              {caseItem.sourceIds.map((sourceId) => {
                const source = getDetectiveSource(sourceId)
                if (!source) return null
                const checked = draft.checkedSourceIds.includes(sourceId)
                return (
                  <li key={sourceId}>
                    <article
                      className={cn(
                        'rounded-[18px] border p-4 sm:p-5',
                        checked ? 'border-border-strong bg-surface' : 'border-border bg-surface-muted/30'
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" size="sm">
                          {copy.sourceKind[source.kind]}
                        </Badge>
                        <span className="text-[12px] text-muted-foreground">{source.year}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-[1.2rem] leading-snug text-foreground">{source.title}</h3>
                      <p className="mt-1 text-[13px] text-muted-foreground">
                        {source.authors} · {source.publisher}
                      </p>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-foreground/85">{source.note}</p>
                      {source.limitations ? (
                        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground/80">{copy.limitations}:</span> {source.limitations}
                        </p>
                      ) : null}
                      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                        {source.url ? (
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1 rounded-sm text-[13px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {copy.openSource}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                        <label className="flex w-fit cursor-pointer items-center gap-2 text-[13px] font-medium text-foreground">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleArray('checkedSourceIds', source.id)}
                            className="h-4 w-4 accent-[hsl(var(--accent))]"
                          />
                          {copy.checkedLabel}
                        </label>
                      </div>
                    </article>
                  </li>
                )
              })}
            </ol>
          </section>

          <section aria-labelledby="detective-timeline-heading">
            <h2 id="detective-timeline-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
              {copy.timelineTitle}
            </h2>
            <ol className="mt-4 space-y-0 border-l border-border pl-5">
              {caseItem.timeline.map((entry, index) => (
                <li key={`${entry.when}-${index}`} className="relative pb-4 last:pb-0">
                  <span
                    className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{entry.when}</p>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-foreground/90">{entry.what}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="detective-techniques-heading">
            <h2 id="detective-techniques-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
              {copy.techniquesQuestion}
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {optionIds.map((id) => {
                const technique = TECHNIQUES.find((item) => item.id === id)
                if (!technique) return null
                const checked = draft.selectedTechniqueIds.includes(id)
                return (
                  <li key={id}>
                    <label
                      className={cn(
                        'flex h-full cursor-pointer items-start gap-3 rounded-[14px] border p-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface',
                        checked ? 'border-accent bg-violet-tint' : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArray('selectedTechniqueIds', id)}
                        className="mt-0.5 h-4 w-4 accent-[hsl(var(--accent))]"
                      />
                      <span className="min-w-0">
                        <span className={cn('block text-[13.5px] font-semibold', checked ? 'text-accent-strong' : 'text-foreground')}>
                          {technique.name}
                        </span>
                        <span className="mt-0.5 block text-[12px] leading-relaxed text-muted-foreground">{technique.whatItIs}</span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="mt-4"
              onClick={() => setTechniquesChecked(true)}
              aria-expanded={techniquesChecked}
              aria-controls="detective-technique-feedback"
            >
              <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.techniquesCheck}
            </Button>

            {techniquesChecked ? (
              <div id="detective-technique-feedback" className="mt-4 rounded-[16px] border border-border bg-surface-muted/50 p-4">
                <h3 className="text-[13px] font-semibold text-foreground">{copy.techniquesFeedback}</h3>
                <ul className="mt-3 space-y-2.5">
                  {correctTechniques.map((item) => {
                    const technique = TECHNIQUES.find((entry) => entry.id === item.techniqueId)
                    const picked = draft.selectedTechniqueIds.includes(item.techniqueId)
                    return (
                      <li key={item.techniqueId} className="flex gap-2.5 text-[13px] leading-relaxed">
                        <span
                          className={cn(
                            'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                            picked ? 'bg-accent text-accent-foreground' : 'border border-border-strong text-muted-foreground'
                          )}
                          aria-hidden="true"
                        >
                          {picked ? <Check className="h-2.5 w-2.5" /> : null}
                        </span>
                        <span className="text-foreground/90">
                          <span className="font-semibold">{technique?.name ?? item.techniqueId}</span>
                          {' — '}
                          {picked ? copy.matchedLabel : copy.missedLabel}. {item.explanation}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                {wrongTechniques.length > 0 ? (
                  <p className="mt-3 border-t border-border pt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                    {wrongTechniques
                      .map((id) => TECHNIQUES.find((technique) => technique.id === id)?.name ?? id)
                      .join(', ')}
                    {' — '}
                    {copy.wrongTechniqueNote}
                  </p>
                ) : null}
              </div>
            ) : null}
          </section>
        </div>

        <aside className="min-w-0">
          <div className="space-y-6 lg:sticky lg:top-8">
            <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6" aria-labelledby="detective-investigation-heading">
              <h2 id="detective-investigation-heading" className="font-serif text-[1.55rem] leading-tight text-foreground">
                {copy.yourInvestigation}
              </h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.investigationHelp}</p>

              <div className="mt-5 space-y-5">
                <Field label={copy.evidenceNeededLabel} htmlFor="detective-evidence-needed" help={copy.evidenceNeededHelp}>
                  <Textarea
                    id="detective-evidence-needed"
                    rows={2}
                    value={draft.evidenceNeeded}
                    onChange={(event) => update('evidenceNeeded', event.target.value)}
                    placeholder={copy.evidenceNeededPlaceholder}
                  />
                </Field>

                <Field label={copy.evidenceNotesLabel} htmlFor="detective-evidence-notes">
                  <Textarea
                    id="detective-evidence-notes"
                    rows={3}
                    value={draft.evidenceNotes}
                    onChange={(event) => update('evidenceNotes', event.target.value)}
                    placeholder={copy.evidenceNotesPlaceholder}
                  />
                </Field>

                <Field label={copy.contextNotesLabel} htmlFor="detective-context-notes">
                  <Textarea
                    id="detective-context-notes"
                    rows={2}
                    value={draft.contextNotes}
                    onChange={(event) => update('contextNotes', event.target.value)}
                    placeholder={copy.contextNotesPlaceholder}
                  />
                </Field>

                <Field label={copy.alternativeLabel} htmlFor="detective-alternative">
                  <Textarea
                    id="detective-alternative"
                    rows={2}
                    value={draft.alternativeExplanation}
                    onChange={(event) => update('alternativeExplanation', event.target.value)}
                    placeholder={copy.alternativePlaceholder}
                  />
                </Field>

                <div>
                  <h3 id="detective-label-heading" className="text-[13px] font-semibold text-foreground">
                    {copy.labelTitle}
                  </h3>
                  <p id="detective-label-help" className="mb-3 mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                    {copy.labelHelp}
                  </p>
                  <EvidenceLabelPicker
                    compact
                    value={draft.label || undefined}
                    onChange={(label) => update('label', label)}
                    labelId="detective-label-heading"
                    describedBy="detective-label-help"
                  />
                </div>

                <Field label={copy.conclusionLabel} htmlFor="detective-conclusion">
                  <Textarea
                    id="detective-conclusion"
                    ruled
                    rows={3}
                    value={draft.conclusion}
                    onChange={(event) => update('conclusion', event.target.value)}
                    placeholder={copy.conclusionPlaceholder}
                  />
                </Field>

                <Field label={copy.reasoningLabel} htmlFor="detective-reasoning">
                  <Textarea
                    id="detective-reasoning"
                    ruled
                    rows={3}
                    value={draft.reasoning}
                    onChange={(event) => update('reasoning', event.target.value)}
                    placeholder={copy.reasoningPlaceholder}
                  />
                </Field>

                <Field label={copy.uncertaintyLabel} htmlFor="detective-uncertainty">
                  <Textarea
                    id="detective-uncertainty"
                    rows={2}
                    value={draft.uncertainty}
                    onChange={(event) => update('uncertainty', event.target.value)}
                    placeholder={copy.uncertaintyPlaceholder}
                  />
                </Field>

                <div>
                  <h3 className="mb-2.5 text-[13px] font-semibold text-foreground">{copy.confidenceLabel}</h3>
                  <ConfidenceSelector value={draft.confidence} onChange={(value) => update('confidence', value)} id="detective-confidence" />
                </div>

                {saveHint ? (
                  <p role="alert" className="text-[12.5px] font-medium text-accent-strong">
                    {saveHint}
                  </p>
                ) : null}

                <div className="flex flex-col gap-3 border-t border-border pt-5">
                  <Button
                    type="button"
                    size="md"
                    onClick={() => void handleSave()}
                    disabled={!canSave || saving}
                    aria-describedby={canSave ? undefined : 'detective-save-hint'}
                  >
                    <CircleCheck className="h-4 w-4" aria-hidden="true" />
                    {copy.recordAction}
                  </Button>
                  {!canSave ? (
                    <p id="detective-save-hint" className="text-[12px] leading-relaxed text-muted-foreground">
                      {saveHintText}
                    </p>
                  ) : null}
                  <Button type="button" variant="secondary" size="sm" onClick={() => void handleCopy()}>
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.exportAction}
                  </Button>
                  {exportStatus === 'copied' ? (
                    <p role="status" className="text-[12px] text-muted-foreground">
                      {copy.copied}
                    </p>
                  ) : null}
                  {exportStatus === 'failed' ? (
                    <p role="status" className="text-[12px] text-muted-foreground">
                      {copy.copyFailed}
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            <section className="rounded-[20px] bg-ink p-5 text-ink-foreground sm:p-6" aria-labelledby="detective-assessment-heading">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">{copy.assessmentTitle}</p>
              <h2 id="detective-assessment-heading" className="mt-2 font-serif text-[1.45rem] leading-snug text-ink-foreground">
                {copy.assessmentTitle}
              </h2>
              <div className="mt-4 space-y-4 text-[13px] leading-relaxed">
                <div>
                  <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-muted">{copy.established}</h3>
                  <ul className="mt-1.5 space-y-1.5">
                    {caseItem.assessment.established.map((item) => (
                      <li key={item} className="flex gap-2 text-ink-foreground/90">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--evidence-supported-border))]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-muted">{copy.uncertain}</h3>
                  <ul className="mt-1.5 space-y-1.5">
                    {caseItem.assessment.uncertain.map((item) => (
                      <li key={item} className="flex gap-2 text-ink-foreground/90">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--stage-challenge))]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-muted">{copy.unsupported}</h3>
                  <ul className="mt-1.5 space-y-1.5">
                    {caseItem.assessment.unsupported.map((item) => (
                      <li key={item} className="flex gap-2 text-ink-foreground/90">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--stage-verify))]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-ink-line pt-3 text-[12.5px] text-ink-muted">
                  <p>
                    <span className="font-semibold text-ink-foreground/90">{copy.suggestedLabel}:</span> {caseItem.suggestedLabel}
                  </p>
                  <p className="mt-2">
                    <span className="font-semibold text-ink-foreground/90">{copy.nextStep}:</span> {caseItem.nextStep}
                  </p>
                </div>
              </div>
            </section>

            <div>
              <Button type="button" variant="ghost" size="sm" onClick={() => setSummaryOpen((open) => !open)} aria-expanded={summaryOpen}>
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.exportToggle}
              </Button>
              {summaryOpen ? (
                <div className="mt-2">
                  <h3 className="text-[12px] font-semibold text-foreground">{copy.summaryTitle}</h3>
                  <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-[12px] border border-border bg-surface-muted/60 p-3 text-[12px] leading-relaxed text-foreground/85">
                    {exportText}
                  </pre>
                </div>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
