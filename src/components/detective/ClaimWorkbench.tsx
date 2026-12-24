'use client'

import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CircleCheck, FileText, RotateCcw, Search } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'
import { Textarea } from '@/components/Textarea'
import { EvidenceLabelPicker } from '@/components/stage/EvidenceLabelPicker'
import { createSession, updateSession } from '@/lib/db'
import type { FeatureText } from '@/lib/i18n/feature-text'
import {
  buildWorkbenchSessionUpdate,
  createEmptyWorkbench,
  extractCandidateClaims,
  formatWorkbenchExport,
  type ExtractedClaim,
  type WorkbenchInput,
} from '@/lib/media-detective'

interface ClaimWorkbenchProps {
  copy: FeatureText['detective']
  onSaved: () => void
}

export function ClaimWorkbench({ copy, onSaved }: ClaimWorkbenchProps) {
  const [input, setInput] = useState<WorkbenchInput>(() => createEmptyWorkbench())
  const [candidates, setCandidates] = useState<ExtractedClaim[]>([])
  const [searched, setSearched] = useState(false)
  const [savedId, setSavedId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [hint, setHint] = useState<string | null>(null)
  const [exportStatus, setExportStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [summaryOpen, setSummaryOpen] = useState(false)
  const checklistRef = useRef<HTMLDivElement>(null)
  const claimInputRef = useRef<HTMLInputElement>(null)

  const exportText = useMemo(() => formatWorkbenchExport(input), [input])

  const update = <K extends keyof WorkbenchInput>(key: K, value: WorkbenchInput[K]) => {
    setInput((current) => ({ ...current, [key]: value }))
  }

  const findClaims = () => {
    const found = extractCandidateClaims(input.pastedText)
    setCandidates(found)
    setSearched(true)
  }

  const useClaim = (claim: string) => {
    update('focalClaim', claim)
    setHint(null)
    window.requestAnimationFrame(() => {
      claimInputRef.current?.focus()
      checklistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const canSave =
    input.focalClaim.trim().length > 0 && Boolean(input.label) && input.reasoning.trim().length > 0

  const needsClaim = input.focalClaim.trim().length === 0

  const handleSave = async () => {
    if (!canSave || saving) return
    setSaving(true)
    setHint(null)
    try {
      const created = await createSession({
        title: input.focalClaim.trim(),
        topic: 'Claim investigation',
        question: `How reliable is the claim: “${input.focalClaim.trim()}”?`,
        claim: input.focalClaim.trim(),
        origin: 'media-detective',
      })
      await updateSession(created.id, buildWorkbenchSessionUpdate(input))
      setSavedId(created.id)
      onSaved()
    } catch (error) {
      console.error('[v0] Could not save workbench investigation:', error)
      setHint(copy.needReasoning)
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

  const reset = () => {
    setInput(createEmptyWorkbench())
    setCandidates([])
    setSearched(false)
    setSavedId(null)
    setHint(null)
    setExportStatus('idle')
    setSummaryOpen(false)
  }

  return (
    <div>
      <h2 className="font-serif text-[1.9rem] leading-tight text-foreground">{copy.workbenchTitle}</h2>
      <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-muted-foreground">{copy.workbenchHelp}</p>
      <Notice tone="warning" className="mt-4 max-w-3xl">
        {copy.workbenchNote}
      </Notice>

      {savedId ? (
        <Notice tone="privacy" className="mt-5 max-w-3xl" icon={<CircleCheck className="h-4 w-4" />}>
          <p className="font-semibold text-foreground">{copy.recorded}</p>
          <Link
            href={`/workspace/${savedId}#ledger`}
            className="mt-1 inline-flex items-center gap-1 font-medium underline underline-offset-2"
          >
            {copy.openLedger}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Notice>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
        <div className="min-w-0 space-y-7">
          <section aria-labelledby="workbench-paste-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
            <h3 id="workbench-paste-heading" className="text-[13px] font-semibold text-foreground">
              {copy.pasteLabel}
            </h3>
            <label htmlFor="workbench-paste" className="sr-only">
              {copy.pasteLabel}
            </label>
            <Textarea
              id="workbench-paste"
              rows={6}
              className="mt-2"
              value={input.pastedText}
              onChange={(event) => update('pastedText', event.target.value)}
              placeholder={copy.pastePlaceholder}
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Button type="button" size="sm" onClick={findClaims} disabled={input.pastedText.trim().length < 24}>
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.findClaims}
              </Button>
              <span className="text-[12px] text-muted-foreground">{copy.workbenchNote}</span>
            </div>

            {searched ? (
              <div className="mt-5 border-t border-border pt-4" aria-live="polite">
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {copy.candidatesTitle}
                </h4>
                {candidates.length === 0 ? (
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{copy.candidatesEmpty}</p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {candidates.map((candidate) => (
                      <li key={candidate.id} className="rounded-[14px] border border-border bg-surface-muted/40 p-3.5">
                        <p className="text-[13.5px] leading-relaxed text-foreground">{candidate.text}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {candidate.cues.map((cue) => (
                            <Badge key={cue} variant="outline" size="sm">
                              {cue}
                            </Badge>
                          ))}
                        </div>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="mt-2.5"
                          onClick={() => useClaim(candidate.text)}
                        >
                          {copy.useClaim}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </section>

          <section ref={checklistRef} aria-labelledby="workbench-claim-heading" className="scroll-mt-6 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
            <h3 id="workbench-claim-heading" className="font-serif text-[1.45rem] leading-tight text-foreground">
              {copy.focalClaim}
            </h3>
            <div className="mt-4 space-y-5">
              <Field label={copy.focalClaim} htmlFor="workbench-focal-claim">
                <Input
                  id="workbench-focal-claim"
                  ref={claimInputRef}
                  value={input.focalClaim}
                  onChange={(event) => update('focalClaim', event.target.value)}
                  placeholder={copy.pastePlaceholder}
                />
              </Field>

              <Field label={copy.evidenceNeededLabel} help={copy.evidenceNeededHelp} htmlFor="workbench-evidence-needed">
                <Textarea
                  id="workbench-evidence-needed"
                  rows={2}
                  value={input.evidenceNeeded}
                  onChange={(event) => update('evidenceNeeded', event.target.value)}
                  placeholder={copy.evidenceNeededPlaceholder}
                />
              </Field>

              <Field label={copy.sourceFoundLabel} htmlFor="workbench-source-found">
                <Input
                  id="workbench-source-found"
                  value={input.sourceFound}
                  onChange={(event) => update('sourceFound', event.target.value)}
                  placeholder={copy.sourceFoundPlaceholder}
                />
              </Field>

              <Field label={copy.sourceUrlLabel} htmlFor="workbench-source-url">
                <Input
                  id="workbench-source-url"
                  type="url"
                  inputMode="url"
                  value={input.sourceUrl}
                  onChange={(event) => update('sourceUrl', event.target.value)}
                  placeholder="https://…"
                />
              </Field>

              <Field
                label={copy.corroborationLabel}
                help={copy.corroborationHelp}
                htmlFor="workbench-corroboration"
              >
                <Textarea
                  id="workbench-corroboration"
                  rows={2}
                  value={input.corroboration}
                  onChange={(event) => update('corroboration', event.target.value)}
                  placeholder={copy.corroborationPlaceholder}
                />
              </Field>
            </div>
          </section>
        </div>

        <div className="min-w-0">
          <section aria-labelledby="workbench-checklist-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
            <h3 id="workbench-checklist-heading" className="font-serif text-[1.45rem] leading-tight text-foreground">
              {copy.workbenchChecklist}
            </h3>

            <div className="mt-5 space-y-5">
              <Field label={copy.contextLabel} help={copy.contextLabelHelp} htmlFor="workbench-context">
                <Textarea
                  id="workbench-context"
                  rows={2}
                  value={input.contextAndDate}
                  onChange={(event) => update('contextAndDate', event.target.value)}
                  placeholder={copy.contextPlaceholder}
                />
              </Field>

              <Field label={copy.manipulationLabel} help={copy.manipulationHelp} htmlFor="workbench-manipulation">
                <Textarea
                  id="workbench-manipulation"
                  rows={2}
                  value={input.manipulationNotes}
                  onChange={(event) => update('manipulationNotes', event.target.value)}
                  placeholder={copy.manipulationPlaceholder}
                />
              </Field>

              <Field label={copy.alternativeLabel} htmlFor="workbench-alternative">
                <Textarea
                  id="workbench-alternative"
                  rows={2}
                  value={input.alternativeExplanation}
                  onChange={(event) => update('alternativeExplanation', event.target.value)}
                  placeholder={copy.alternativePlaceholder}
                />
              </Field>

              <div>
                <h4 id="workbench-label-heading" className="text-[13px] font-semibold text-foreground">
                  {copy.labelTitle}
                </h4>
                <p id="workbench-label-help" className="mb-3 mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  {copy.labelHelp}
                </p>
                <EvidenceLabelPicker
                  compact
                  value={input.label || undefined}
                  onChange={(label) => update('label', label)}
                  labelId="workbench-label-heading"
                  describedBy="workbench-label-help"
                />
              </div>

              <Field label={copy.reasoningLabel} htmlFor="workbench-reasoning">
                <Textarea
                  id="workbench-reasoning"
                  ruled
                  rows={3}
                  value={input.reasoning}
                  onChange={(event) => update('reasoning', event.target.value)}
                  placeholder={copy.reasoningPlaceholder}
                />
              </Field>

              <Field label={copy.unresolvedLabel} htmlFor="workbench-unresolved">
                <Textarea
                  id="workbench-unresolved"
                  rows={2}
                  value={input.unresolved}
                  onChange={(event) => update('unresolved', event.target.value)}
                  placeholder={copy.unresolvedPlaceholder}
                />
              </Field>

              {hint ? (
                <p role="alert" className="text-[12.5px] font-medium text-accent-strong">
                  {hint}
                </p>
              ) : null}

              <div className="flex flex-col gap-3 border-t border-border pt-5">
                <Button
                  type="button"
                  size="md"
                  onClick={() => void handleSave()}
                  disabled={!canSave || saving}
                  aria-describedby={canSave ? undefined : 'workbench-save-hint'}
                >
                  <CircleCheck className="h-4 w-4" aria-hidden="true" />
                  {copy.recordAction}
                </Button>
                {!canSave ? (
                  <p id="workbench-save-hint" className="text-[12px] leading-relaxed text-muted-foreground">
                    {needsClaim ? copy.needClaim : !input.label ? copy.needLabel : copy.needReasoning}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="secondary" size="sm" onClick={() => void handleCopy()}>
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.exportAction}
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={reset}>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.clearAction}
                  </Button>
                </div>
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

          <div className="mt-4">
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
      </div>
    </div>
  )
}
