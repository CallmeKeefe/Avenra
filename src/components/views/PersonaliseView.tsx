'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, CircleCheck, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Field } from '@/components/Field'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Textarea } from '@/components/Textarea'
import {
  COMPANION_MODES,
  COMPANION_NOTE_MAX_CHARS,
  COMPANION_OPTIONS,
  DEFAULT_COMPANION_PROFILE,
  LEARNING_GOALS,
  PREFERENCE_KEYS,
  buildPreferenceInstructions,
  getChangedPreferenceKeys,
  readStoredCompanionProfile,
  resetStoredCompanionProfile,
  storeCompanionProfile,
  type CompanionMode,
  type CompanionProfile,
  type LearningGoal,
  type PreferenceKey,
} from '@/lib/companion-preferences'
import { useFeatureText } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

export default function PersonaliseView() {
  const { copy: text } = useFeatureText()
  const copy = text.personalise
  const [profile, setProfile] = useState<CompanionProfile>(() => ({
    ...DEFAULT_COMPANION_PROFILE,
    goals: [],
  }))
  const [previewMode, setPreviewMode] = useState<CompanionMode | ''>('')
  const [notice, setNotice] = useState<'idle' | 'saved' | 'reset'>('idle')

  useEffect(() => {
    setProfile(readStoredCompanionProfile())
  }, [])

  const apply = (next: CompanionProfile) => {
    setProfile(next)
    storeCompanionProfile(next)
    setNotice('saved')
  }

  const toggleGoal = (goal: LearningGoal) => {
    const has = profile.goals.includes(goal)
    const goals = has
      ? profile.goals.filter((item) => item !== goal)
      : LEARNING_GOALS.filter((item) => item === goal || profile.goals.includes(item))
    apply({ ...profile, goals })
  }

  const reset = () => {
    setProfile(resetStoredCompanionProfile())
    setPreviewMode('')
    setNotice('reset')
  }

  const preview = useMemo(
    () => buildPreferenceInstructions(profile, previewMode || null).trim(),
    [profile, previewMode]
  )

  const changedCount = getChangedPreferenceKeys(profile).length
  const customised = changedCount > 0 || profile.goals.length > 0 || profile.note.trim().length > 0

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead} />

        <Notice tone="privacy" className="mt-7 max-w-4xl">
          {copy.honesty}
        </Notice>

        <div className="mt-9 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div className="min-w-0 space-y-10">
            <section aria-labelledby="personalise-goals-heading">
              <h2 id="personalise-goals-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
                {copy.onboardingTitle}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">{copy.goalsHelp}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {LEARNING_GOALS.map((goal) => {
                  const selected = profile.goals.includes(goal)
                  return (
                    <li key={goal}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleGoal(goal)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                          selected
                            ? 'border-accent bg-violet-tint text-accent-strong'
                            : 'border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted'
                        )}
                      >
                        {selected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                        {copy.goals[goal]}
                      </button>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-6">
                <Field label={copy.noteLabel} help={copy.noteHelp} htmlFor="personalise-note">
                  <Textarea
                    id="personalise-note"
                    ruled
                    rows={3}
                    maxLength={COMPANION_NOTE_MAX_CHARS}
                    value={profile.note}
                    onChange={(event) => apply({ ...profile, note: event.target.value })}
                    placeholder={copy.notePlaceholder}
                    aria-describedby="personalise-note-count"
                  />
                </Field>
                <p id="personalise-note-count" className="mt-1.5 text-right text-[11.5px] tabular-nums text-muted-foreground">
                  {profile.note.length}/{COMPANION_NOTE_MAX_CHARS}
                </p>
              </div>
            </section>

            <section aria-labelledby="personalise-prefs-heading">
              <h2 id="personalise-prefs-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
                {copy.prefsTitle}
              </h2>

              <div className="mt-6 space-y-7">
                {PREFERENCE_KEYS.map((key: PreferenceKey) => {
                  const group = copy.groups[key]
                  const options = COMPANION_OPTIONS[key]
                  const optionLabels = copy.options[key] as Record<string, string>
                  const current = profile[key] as string
                  return (
                    <fieldset key={key}>
                      <legend className="font-sans text-[13.5px] font-semibold text-foreground">{group.label}</legend>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{group.help}</p>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {options.map((value) => {
                          const checked = current === value
                          const optionId = `pref-${key}-${value}`
                          return (
                            <label
                              key={value}
                              htmlFor={optionId}
                              className={cn(
                                'flex cursor-pointer items-center gap-2.5 rounded-[12px] border px-3.5 py-2.5 text-[13.5px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background',
                                checked
                                  ? 'border-accent bg-violet-tint text-accent-strong shadow-[0_1px_0_0_hsl(var(--accent)/0.35)]'
                                  : 'border-border bg-surface text-foreground hover:border-border-strong hover:bg-surface-muted'
                              )}
                            >
                              <input
                                id={optionId}
                                type="radio"
                                name={`pref-${key}`}
                                checked={checked}
                                onChange={() => apply({ ...profile, [key]: value })}
                                className="sr-only"
                              />
                              <span
                                className={cn(
                                  'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                                  checked ? 'border-accent bg-accent text-accent-foreground' : 'border-border-strong bg-surface'
                                )}
                                aria-hidden="true"
                              >
                                {checked ? <span className="h-1.5 w-1.5 rounded-full bg-accent-foreground" /> : null}
                              </span>
                              {optionLabels[value] ?? value}
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>
                  )
                })}
              </div>
            </section>
          </div>

          <aside className="min-w-0">
            <div className="space-y-6 lg:sticky lg:top-8">
              <section aria-labelledby="personalise-summary-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
                <h2 id="personalise-summary-heading" className="font-serif text-[1.45rem] leading-tight text-foreground">
                  {copy.summaryTitle}
                </h2>
                <div className="mt-2">
                  <Badge variant={customised ? 'violet' : 'neutral'} size="sm">
                    {customised
                      ? copy.changedCount.replace(
                          '{count}',
                          String(
                            changedCount +
                              (profile.goals.length > 0 ? 1 : 0) +
                              (profile.note.trim() ? 1 : 0)
                          )
                        )
                      : copy.summaryEmpty.split('.')[0]}
                  </Badge>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.summaryNote}</p>

                {customised ? (
                  <>
                    {profile.goals.length > 0 ? (
                      <p className="mt-4 text-[12.5px] leading-relaxed text-foreground/85">
                        <span className="font-semibold">{copy.onboardingTitle}:</span>{' '}
                        {profile.goals.map((goal) => copy.goals[goal]).join(', ')}
                      </p>
                    ) : null}
                    <dl className="mt-4 space-y-2 border-t border-border pt-4">
                      {PREFERENCE_KEYS.map((key) => {
                        const labels = copy.options[key] as Record<string, string>
                        return (
                          <div key={key} className="flex items-baseline justify-between gap-3 text-[12.5px]">
                            <dt className="text-muted-foreground">{copy.groups[key].label}</dt>
                            <dd className="text-right font-medium text-foreground">
                              {labels[profile[key] as string] ?? String(profile[key])}
                            </dd>
                          </div>
                        )
                      })}
                    </dl>
                    {profile.note.trim() ? (
                      <p className="mt-4 border-t border-border pt-3 text-[12.5px] leading-relaxed text-foreground/85">
                        <span className="font-semibold">{copy.noteLabel}:</span> {profile.note}
                      </p>
                    ) : null}
                  </>
                ) : (
                  <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{copy.summaryEmpty}</p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  <Button type="button" variant="secondary" size="sm" onClick={reset}>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.resetAction}
                  </Button>
                  {notice !== 'idle' ? (
                    <span role="status" className="inline-flex items-center gap-1 text-[12px] text-muted-foreground">
                      <CircleCheck className="h-3.5 w-3.5 text-accent-strong" aria-hidden="true" />
                      {notice === 'reset' ? copy.resetDone : text.common.savedLocally}
                    </span>
                  ) : null}
                </div>
              </section>

              <section aria-labelledby="personalise-preview-heading" className="rounded-[20px] border border-border bg-surface p-5 shadow-paper">
                <h2 id="personalise-preview-heading" className="flex items-center gap-2 font-serif text-[1.3rem] leading-tight text-foreground">
                  <Sparkles className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                  {copy.previewTitle}
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.previewHelp}</p>

                <label htmlFor="personalise-preview-mode" className="mt-4 block text-[12px] font-semibold text-foreground">
                  {copy.previewModeLabel}
                </label>
                <select
                  id="personalise-preview-mode"
                  value={previewMode}
                  onChange={(event) => setPreviewMode(event.target.value as CompanionMode | '')}
                  className="mt-1.5 h-10 w-full rounded-[10px] border border-border bg-surface px-3 text-[13px] text-foreground hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">{copy.modeDefault}</option>
                  {COMPANION_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {text.modes[mode]}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">{copy.modeHint}</p>

                <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-[12px] border border-border bg-surface-muted/60 p-3 text-[11.5px] leading-relaxed text-foreground/85">
                  {preview}
                </pre>
                <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">{copy.previewReplyHint}</p>
              </section>

              <div className="flex flex-col gap-2">
                <Link href="/companion" className={buttonStyles({ variant: 'primary', size: 'md', className: 'justify-between' })}>
                  {copy.openCompanion}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/preferences" className={buttonStyles({ variant: 'secondary', size: 'md', className: 'justify-between' })}>
                  {copy.openPreferences}
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  )
}
