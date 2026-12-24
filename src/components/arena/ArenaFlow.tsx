'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleCheck,
  ExternalLink,
  Lightbulb,
  Scale,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { ConfidenceSelector } from '@/components/ConfidenceSelector'
import { Field } from '@/components/Field'
import { Notice } from '@/components/Notice'
import { Textarea } from '@/components/Textarea'
import { ListEditor } from '@/components/stage/ListEditor'
import { createSession, updateSession } from '@/lib/db'
import {
  ARENA_DECISIONS,
  buildArenaSessionUpdate,
  createEmptyArenaDraft,
  getArenaReading,
  type ArenaCase,
  type ArenaDraft,
  type ArenaMode,
} from '@/lib/opinion-arena'
import type { FeatureText } from '@/lib/i18n/feature-text'
import { cn } from '@/lib/utils'

const STEPS = ['position', 'assumptions', 'evidence', 'perspectives', 'challenge', 'decide'] as const
type Step = (typeof STEPS)[number]

const STEP_HEADING_KEYS: Record<Step, keyof FeatureText['arena'] | null> = {
  position: null,
  assumptions: 'assumptionsTitle',
  evidence: 'evidenceTitle',
  perspectives: 'perspectivesTitle',
  challenge: 'challengeTitle',
  decide: 'decideTitle',
}

interface ArenaFlowProps {
  arenaCase: ArenaCase
  mode: ArenaMode
  copy: FeatureText['arena']
  difficultyLabel: string
  onExit: () => void
}

const STANCE_CLASS: Record<string, string> = {
  supports:
    'border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
  challenges:
    'border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] text-[hsl(var(--evidence-contradicted-text))]',
  complicates:
    'border-[hsl(var(--evidence-mixed-border))] bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]',
}

export function ArenaFlow({ arenaCase, mode, copy, difficultyLabel, onExit }: ArenaFlowProps) {
  const [draft, setDraft] = useState<ArenaDraft>(() => createEmptyArenaDraft(mode))
  const [stepIndex, setStepIndex] = useState(0)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const step: Step = STEPS[stepIndex]
  const stepNumber = stepIndex + 1
  const stepTitle = copy.steps[step]
  const headingKey = STEP_HEADING_KEYS[step]
  const headingText = headingKey ? (copy[headingKey] as string) : stepTitle

  const update = <K extends keyof ArenaDraft>(key: K, value: ArenaDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const toggleId = (key: 'assumptionIds' | 'examinedEvidenceIds', id: string) => {
    setDraft((current) => {
      const list = current[key]
      return {
        ...current,
        [key]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id],
      }
    })
  }

  const goToStep = (next: number) => {
    setStepIndex(Math.max(0, Math.min(STEPS.length - 1, next)))
    setError(null)
    window.requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: false }))
  }

  const canContinue = step === 'position' ? draft.initialPosition.trim().length > 0 : true
  const canRecord =
    Boolean(draft.decision) &&
    draft.finalPosition.trim().length > 0 &&
    draft.finalRationale.trim().length > 0

  const handleRecord = async () => {
    if (!canRecord || saving) return
    setSaving(true)
    setError(null)
    try {
      let id = sessionId
      if (!id) {
        const created = await createSession({
          title: arenaCase.question,
          topic: arenaCase.question,
          question: arenaCase.question,
          origin: 'opinion-arena',
          caseId: arenaCase.id,
        })
        id = created.id
      }
      await updateSession(id, buildArenaSessionUpdate(arenaCase, draft))
      setSessionId(id)
      setSavedAt(new Date().toISOString())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (cause) {
      console.error('[v0] Could not record Opinion Arena session:', cause)
      setError(copy.saveError)
    } finally {
      setSaving(false)
    }
  }

  if (savedAt && sessionId) {
    return (
      <div className="max-w-3xl">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {copy.backToCases}
        </button>

        <section className="mt-6 overflow-hidden rounded-[22px] border border-border bg-surface shadow-paper">
          <span aria-hidden="true" className="block h-[3px] bg-accent" />
          <div className="p-6 sm:p-9">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
              <CircleCheck className="h-4 w-4" aria-hidden="true" />
              {copy.recordedEyebrow}
            </p>
            <h2 className="mt-4 text-balance font-serif text-[2rem] leading-[1.08] text-foreground sm:text-[2.5rem]">
              {copy.recordedTitle}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              {copy.recordedBody}
            </p>

            <div className="mt-8 grid gap-5 border-y border-border py-6 sm:grid-cols-2">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {copy.finalPositionLabel}
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-foreground">
                  {draft.finalPosition}
                </p>
              </div>
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {copy.finalRationaleLabel}
                </p>
                <p className="mt-2 whitespace-pre-wrap break-words text-[14.5px] leading-relaxed text-muted-foreground">
                  {draft.finalRationale}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/workspace/${sessionId}#ledger`}
                className={buttonStyles({ variant: 'primary', size: 'lg' })}
              >
                {copy.openLedger}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Button variant="secondary" size="lg" onClick={onExit}>
                {copy.startAnother}
              </Button>
            </div>
            <p className="mt-4 text-[12.5px] text-muted-foreground">{copy.recordDate}</p>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <button
        type="button"
        onClick={onExit}
        className="inline-flex items-center gap-1.5 rounded-sm text-[13px] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {copy.backToCases}
      </button>

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="violet" size="sm">
            {copy.modes[mode].label}
          </Badge>
          <Badge variant="outline" size="sm">
            {difficultyLabel}
          </Badge>
        </div>
        <h2 className="mt-4 max-w-3xl text-balance font-serif text-[2rem] leading-[1.08] text-foreground sm:text-[2.6rem]">
          {arenaCase.question}
        </h2>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">{copy.objectiveLabel}:</span>{' '}
          {arenaCase.learningObjective}
        </p>
      </header>

      <nav aria-label={copy.stepLabel.replace('{current}', String(stepNumber)).replace('{total}', String(STEPS.length))} className="mt-7">
        <ol className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-6 sm:gap-2 sm:overflow-visible">
          {STEPS.map((item, index) => {
            const current = index === stepIndex
            const done = index < stepIndex
            return (
              <li
                key={item}
                aria-current={current ? 'step' : undefined}
                className={cn(
                  'flex min-w-[7.5rem] items-center gap-2 rounded-[12px] border px-2.5 py-2 text-[12px] font-medium transition-colors sm:min-w-0',
                  current
                    ? 'border-accent bg-violet-tint text-accent-strong'
                    : done
                      ? 'border-border bg-surface text-foreground'
                      : 'border-border/70 bg-surface-muted/40 text-muted-foreground'
                )}
              >
                <span
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-serif text-[11px] tabular-nums',
                    current
                      ? 'bg-accent text-accent-foreground'
                      : done
                        ? 'bg-ink text-ink-foreground'
                        : 'border border-border-strong text-muted-foreground'
                  )}
                  aria-hidden="true"
                >
                  {done ? <Check className="h-3 w-3" /> : index + 1}
                </span>
                <span className="truncate">{copy.steps[item]}</span>
              </li>
            )
          })}
        </ol>
      </nav>

      <p className="mt-3 text-[11.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {copy.stepLabel.replace('{current}', String(stepNumber)).replace('{total}', String(STEPS.length))}
      </p>

      <section
        aria-labelledby="arena-step-heading"
        className="mt-4 rounded-[22px] border border-border bg-surface p-5 shadow-paper sm:p-8"
      >
        <h3
          id="arena-step-heading"
          ref={headingRef}
          tabIndex={-1}
          className="font-serif text-[1.65rem] leading-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:text-[1.9rem]"
        >
          {headingText}
        </h3>

        {step === 'position' ? (
          <div className="mt-5 space-y-7">
            <div className="rounded-[16px] border border-border bg-surface-muted/50 p-4 sm:p-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {copy.framingLabel}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{arenaCase.framing}</p>
              <p className="mt-4 text-[13.5px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">{copy.focalClaim}:</span>{' '}
                <span className="italic">“{arenaCase.claim}”</span>
              </p>
            </div>

            <Field
              label={copy.positionLabel}
              help={copy.positionHelp}
              helpId="arena-position-help"
              htmlFor="arena-position"
            >
              <Textarea
                id="arena-position"
                ruled
                rows={4}
                value={draft.initialPosition}
                onChange={(event) => update('initialPosition', event.target.value)}
                placeholder={copy.positionPlaceholder}
                aria-describedby="arena-position-help"
              />
            </Field>

            <Field label={copy.rationaleLabel} htmlFor="arena-rationale">
              <Textarea
                id="arena-rationale"
                rows={3}
                value={draft.rationale}
                onChange={(event) => update('rationale', event.target.value)}
                placeholder={copy.positionPlaceholder}
              />
            </Field>

            <div>
              <h4 className="mb-2.5 text-[13px] font-semibold text-foreground">{copy.confidenceLabel}</h4>
              <ConfidenceSelector value={draft.confidence} onChange={(value) => update('confidence', value)} id="arena-confidence" />
            </div>

            <Field
              label={copy.changeMindLabel}
              help={copy.changeMindHelp}
              htmlFor="arena-change-mind"
              optional="Optional"
            >
              <Textarea
                id="arena-change-mind"
                rows={2}
                value={draft.whatWouldChangeMind}
                onChange={(event) => update('whatWouldChangeMind', event.target.value)}
                placeholder={copy.changeMindPlaceholder}
              />
            </Field>
          </div>
        ) : null}

        {step === 'assumptions' ? (
          <div className="mt-5 space-y-6">
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{copy.assumptionsHelp}</p>
            <ul className="space-y-3">
              {arenaCase.assumptions.map((assumption) => {
                const checked = draft.assumptionIds.includes(assumption.id)
                return (
                  <li key={assumption.id}>
                    <label
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-[16px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface',
                        checked
                          ? 'border-accent bg-violet-tint'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleId('assumptionIds', assumption.id)}
                        className="sr-only"
                      />
                      <span
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border',
                          checked ? 'border-accent bg-accent text-accent-foreground' : 'border-border-strong bg-surface'
                        )}
                        aria-hidden="true"
                      >
                        {checked ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                      <span className="min-w-0">
                        <span className={cn('block font-serif text-[1.15rem] leading-snug', checked ? 'text-accent-strong' : 'text-foreground')}>
                          “{assumption.text}”
                        </span>
                        <span className="mt-1.5 block text-[13px] leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground/80">{copy.assumptionNote}:</span> {assumption.note}
                        </span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>

            <div>
              <h4 className="text-[13px] font-semibold text-foreground">{copy.ownAssumptions}</h4>
              <div className="mt-2.5">
                <ListEditor
                  items={draft.ownAssumptions}
                  onChange={(items) => update('ownAssumptions', items)}
                  placeholder={copy.ownAssumptionPlaceholder}
                  addLabel={copy.addAssumption}
                  itemLabel={copy.ownAssumptions}
                />
              </div>
            </div>
          </div>
        ) : null}

        {step === 'evidence' ? (
          <div className="mt-5 space-y-6">
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{copy.evidenceHelp}</p>
            <ul className="space-y-4">
              {arenaCase.evidence.map((card) => {
                const reading = getArenaReading(card.readingId)
                const examined = draft.examinedEvidenceIds.includes(card.id)
                return (
                  <li key={card.id}>
                    <article
                      className={cn(
                        'rounded-[18px] border p-4 transition-colors sm:p-5',
                        examined ? 'border-border-strong bg-surface' : 'border-border bg-surface-muted/30'
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={card.basis === 'research' ? 'violet' : 'outline'} size="sm">
                          {copy.basis[card.basis]}
                        </Badge>
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium',
                            STANCE_CLASS[card.stance]
                          )}
                        >
                          {copy.stance[card.stance]}
                        </span>
                      </div>
                      <h4 className="mt-3 font-serif text-[1.3rem] leading-snug text-foreground">{card.title}</h4>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/85">{card.body}</p>
                      {reading ? (
                        <div className="mt-4 border-t border-border pt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                          <p className="flex items-start gap-2">
                            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
                            <span>
                              {reading.authors} ({reading.year}). <span className="italic">{reading.title}</span>. {reading.publication}.
                              {reading.note ? <span className="block text-[12px] text-muted-foreground/90">{reading.note}</span> : null}
                            </span>
                          </p>
                          {reading.url ? (
                            <a
                              href={reading.url}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="mt-2 inline-flex items-center gap-1 rounded-sm font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {copy.openPublication}
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              <span className="sr-only"> ({reading.title})</span>
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                      <label className="mt-4 flex w-fit cursor-pointer items-center gap-2 text-[13px] font-medium text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface">
                        <input
                          type="checkbox"
                          checked={examined}
                          onChange={() => toggleId('examinedEvidenceIds', card.id)}
                          className="h-4 w-4 accent-[hsl(var(--accent))]"
                        />
                        {copy.examinedLabel}
                      </label>
                    </article>
                  </li>
                )
              })}
            </ul>

            <Field label={copy.evidenceNotesLabel} htmlFor="arena-evidence-notes">
              <Textarea
                id="arena-evidence-notes"
                ruled
                rows={4}
                value={draft.evidenceNotes}
                onChange={(event) => update('evidenceNotes', event.target.value)}
                placeholder={copy.evidenceNotesPlaceholder}
              />
            </Field>
          </div>
        ) : null}

        {step === 'perspectives' ? (
          <div className="mt-5 space-y-6">
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{copy.perspectivesHelp}</p>
            <div className="grid gap-4 lg:grid-cols-3">
              {arenaCase.perspectives.map((perspective) => (
                <article key={perspective.id} className="flex flex-col rounded-[18px] border border-border bg-surface p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
                    <Scale className="h-4 w-4" />
                  </span>
                  <h4 className="mt-3 font-serif text-[1.25rem] leading-snug text-foreground">{perspective.label}</h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{perspective.summary}</p>
                  <p className="mt-4 border-t border-border pt-3 text-[13px] leading-relaxed text-foreground/85">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {copy.strongestPoint}
                    </span>
                    {perspective.strongestPoint}
                  </p>
                </article>
              ))}
            </div>

            {mode === 'steelman' && arenaCase.steelman ? (
              <div className="rounded-[18px] border border-accent/40 bg-violet-tint/50 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
                  <div className="min-w-0">
                    <h4 className="font-serif text-[1.25rem] leading-snug text-foreground">
                      {copy.modes.steelman.label}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{arenaCase.steelman.prompt}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <Field label={copy.steelmanLabel} help={copy.steelmanHelp} htmlFor="arena-steelman">
                    <Textarea
                      id="arena-steelman"
                      ruled
                      rows={4}
                      value={draft.steelmanResponse}
                      onChange={(event) => update('steelmanResponse', event.target.value)}
                      placeholder={copy.steelmanPlaceholder}
                    />
                  </Field>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {step === 'challenge' ? (
          <div className="mt-5 space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-[18px] border border-border bg-surface p-5">
                <Badge variant="outline" size="sm">{copy.challengeAgreeTitle}</Badge>
                <p className="mt-3 font-serif text-[1.15rem] leading-snug text-foreground">{arenaCase.challenges.ifAgree}</p>
              </article>
              <article className="rounded-[18px] border border-border bg-surface p-5">
                <Badge variant="outline" size="sm">{copy.challengeDisagreeTitle}</Badge>
                <p className="mt-3 font-serif text-[1.15rem] leading-snug text-foreground">{arenaCase.challenges.ifDisagree}</p>
              </article>
            </div>

            {mode === 'social-pressure' && arenaCase.socialPressure ? (
              <section className="rounded-[18px] bg-ink p-5 text-ink-foreground sm:p-6">
                <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.socialPressureTitle}
                </p>
                <p className="mt-3 text-[12.5px] font-medium text-ink-muted">
                  {copy.socialPressureGroup.replace('{group}', arenaCase.socialPressure.group)}
                </p>
                <p className="mt-1 font-serif text-[1.35rem] leading-snug text-ink-foreground">
                  “{arenaCase.socialPressure.consensus}”
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">{arenaCase.socialPressure.note}</p>
                <div className="mt-5 [&_label]:text-ink-foreground [&_textarea]:border-ink-line [&_textarea]:bg-ink [&_textarea]:text-ink-foreground [&_textarea]:placeholder:text-ink-muted [&_p]:text-ink-muted">
                  <Field label={copy.pressureResponseLabel} htmlFor="arena-pressure">
                    <Textarea
                      id="arena-pressure"
                      rows={3}
                      value={draft.pressureResponse}
                      onChange={(event) => update('pressureResponse', event.target.value)}
                      placeholder={copy.pressureResponsePlaceholder}
                    />
                  </Field>
                </div>
              </section>
            ) : null}

            {mode === 'fomo-lab' ? (
              <section className="rounded-[18px] border border-border bg-surface-muted/50 p-4 sm:p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {copy.fomoTitle}
                </p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/90">
                  {arenaCase.fomo ?? arenaCase.framing}
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label={copy.fomoWant} htmlFor="arena-fomo-want">
                    <Textarea id="arena-fomo-want" rows={2} value={draft.fomoWant} onChange={(event) => update('fomoWant', event.target.value)} />
                  </Field>
                  <Field label={copy.fomoFear} htmlFor="arena-fomo-fear">
                    <Textarea id="arena-fomo-fear" rows={2} value={draft.fomoFear} onChange={(event) => update('fomoFear', event.target.value)} />
                  </Field>
                  <Field label={copy.fomoOthers} htmlFor="arena-fomo-others">
                    <Textarea id="arena-fomo-others" rows={2} value={draft.fomoOthers} onChange={(event) => update('fomoOthers', event.target.value)} />
                  </Field>
                  <Field label={copy.fomoTradeoffs} htmlFor="arena-fomo-tradeoffs">
                    <Textarea id="arena-fomo-tradeoffs" rows={2} value={draft.fomoTradeoffs} onChange={(event) => update('fomoTradeoffs', event.target.value)} />
                  </Field>
                </div>
              </section>
            ) : null}

            <Field
              label={copy.counterResponseLabel}
              htmlFor="arena-counter-response"
              help={copy.perspectivesHelp}
            >
              <Textarea
                id="arena-counter-response"
                ruled
                rows={4}
                value={draft.counterResponse}
                onChange={(event) => update('counterResponse', event.target.value)}
                placeholder={copy.counterResponsePlaceholder}
              />
            </Field>
          </div>
        ) : null}

        {step === 'decide' ? (
          <div className="mt-5 space-y-7">
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{copy.decideHelp}</p>

            <fieldset>
              <legend className="sr-only">{copy.decideTitle}</legend>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {ARENA_DECISIONS.map((decision) => {
                  const option = copy.decisions[decision]
                  const checked = draft.decision === decision
                  const optionId = `arena-decision-${decision}`
                  return (
                    <label
                      key={decision}
                      htmlFor={optionId}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-[16px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface',
                        checked
                          ? 'border-accent bg-violet-tint shadow-paper'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                      )}
                    >
                      <input
                        id={optionId}
                        type="radio"
                        name="arena-decision"
                        checked={checked}
                        onChange={() => update('decision', decision)}
                        className="mt-0.5 h-4 w-4 accent-[hsl(var(--accent))]"
                      />
                      <span className="min-w-0">
                        <span className={cn('block text-[14px] font-semibold', checked ? 'text-accent-strong' : 'text-foreground')}>
                          {option.label}
                        </span>
                        <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">{option.hint}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <Field label={copy.finalPositionLabel} htmlFor="arena-final-position">
              <Textarea
                id="arena-final-position"
                ruled
                rows={3}
                value={draft.finalPosition}
                onChange={(event) => update('finalPosition', event.target.value)}
                placeholder={copy.finalPositionPlaceholder}
              />
            </Field>

            <Field label={copy.finalRationaleLabel} htmlFor="arena-final-rationale">
              <Textarea
                id="arena-final-rationale"
                ruled
                rows={4}
                value={draft.finalRationale}
                onChange={(event) => update('finalRationale', event.target.value)}
                placeholder={copy.positionPlaceholder}
              />
            </Field>

            <div>
              <h4 className="mb-2.5 text-[13px] font-semibold text-foreground">{copy.finalConfidenceLabel}</h4>
              <ConfidenceSelector value={draft.finalConfidence} onChange={(value) => update('finalConfidence', value)} id="arena-final-confidence" />
            </div>

            <Field
              label={copy.transferLabel}
              help={copy.transferHelp}
              htmlFor="arena-transfer"
              optional="Optional"
            >
              <Textarea
                id="arena-transfer"
                rows={2}
                value={draft.transferResponse}
                onChange={(event) => update('transferResponse', event.target.value)}
              />
            </Field>

            {error ? (
              <Notice tone="warning" title={copy.saveError}>
                <span className="sr-only">{error}</span>
              </Notice>
            ) : null}

            <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p id="arena-record-hint" className="text-[12.5px] leading-relaxed text-muted-foreground">
                {copy.recordDate}
              </p>
              <Button
                type="button"
                size="lg"
                onClick={() => void handleRecord()}
                disabled={!canRecord || saving}
                aria-describedby={canRecord ? undefined : 'arena-record-need'}
              >
                <CircleCheck className="h-4 w-4" aria-hidden="true" />
                {saving ? copy.recording : copy.recordAction}
              </Button>
            </div>
            {!canRecord ? (
              <p id="arena-record-need" className="-mt-4 text-[12.5px] font-medium text-accent-strong">
                {copy.needFinal}
              </p>
            ) : null}
          </div>
        ) : null}

        {step !== 'decide' ? (
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => goToStep(stepIndex - 1)}
              disabled={stepIndex === 0}
              className="-ml-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.back}
            </Button>
            <div className="flex flex-col items-stretch gap-2 sm:items-end">
              <Button
                type="button"
                size="lg"
                onClick={() => goToStep(stepIndex + 1)}
                disabled={!canContinue}
                aria-describedby={!canContinue ? 'arena-position-need' : undefined}
              >
                {copy.next}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {!canContinue ? (
                <p id="arena-position-need" className="text-[12.5px] font-medium text-accent-strong">
                  {copy.needPosition}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="mt-6 border-t border-border pt-6">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={() => goToStep(stepIndex - 1)}
              className="-ml-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {copy.back}
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
