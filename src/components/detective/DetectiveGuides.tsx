'use client'

import { useState } from 'react'
import { ArrowRight, Check, RotateCcw, ShieldQuestion, Sparkles } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import type { FeatureText } from '@/lib/i18n/feature-text'
import {
  PRACTICE_ITEMS,
  SYNTHETIC_MEDIA_NOTES,
  TECHNIQUES,
  getTechniqueName,
  type PracticeAnswer,
} from '@/lib/media-detective'

interface GuideProps {
  copy: FeatureText['detective']
}

export function TechniqueLibrary({ copy }: GuideProps) {
  return (
    <div>
      <h2 className="font-serif text-[1.9rem] leading-tight text-foreground">{copy.techniquesTitle}</h2>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{copy.techniquesHelp}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {TECHNIQUES.map((technique) => (
          <li key={technique.id}>
            <article className="flex h-full flex-col rounded-[18px] border border-border bg-surface p-5 shadow-paper">
              <h3 className="font-serif text-[1.3rem] leading-snug text-foreground">{technique.name}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-foreground/85">{technique.whatItIs}</p>
              <div className="mt-3 rounded-[12px] bg-surface-muted/60 p-3">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {copy.techniqueExample}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed italic text-foreground/85">{technique.example}</p>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground/80">{copy.techniqueCheck}:</span> {technique.whatToCheck}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SyntheticMediaGuide({ copy }: GuideProps) {
  return (
    <div>
      <h2 className="font-serif text-[1.9rem] leading-tight text-foreground">{copy.syntheticTitle}</h2>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{copy.syntheticHelp}</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {SYNTHETIC_MEDIA_NOTES.map((note) => (
          <li key={note.id}>
            <article className="flex h-full flex-col rounded-[18px] border border-border bg-surface p-5 shadow-paper">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
                <Sparkles className="h-4 w-4" />
              </span>
              <h3 className="mt-3 font-serif text-[1.3rem] leading-snug text-foreground">{note.title}</h3>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-foreground/85">{note.body}</p>
              <p className="mt-4 border-t border-border pt-3 text-[13px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground/80">{copy.syntheticCheck}:</span> {note.check}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}

function answerLabel(answer: PracticeAnswer, copy: FeatureText['detective']): string {
  if (answer === 'credible' || answer === 'unclear') return copy.practiceLabels[answer]
  return getTechniqueName(answer) ?? answer
}

export function PracticeLab({ copy }: GuideProps) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [checked, setChecked] = useState(false)

  const item = PRACTICE_ITEMS[index]
  const isLast = index === PRACTICE_ITEMS.length - 1
  const correct = checked && selected === item.answer

  const check = () => {
    if (!selected) return
    setChecked(true)
  }

  const next = () => {
    if (isLast) {
      setIndex(0)
    } else {
      setIndex((current) => current + 1)
    }
    setSelected('')
    setChecked(false)
  }

  const restart = () => {
    setIndex(0)
    setSelected('')
    setChecked(false)
  }

  return (
    <div className="max-w-4xl">
      <h2 className="font-serif text-[1.9rem] leading-tight text-foreground">{copy.practiceTitle}</h2>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{copy.practiceHelp}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge variant="outline" size="sm">
          {copy.practiceProgress.replace('{current}', String(index + 1)).replace('{total}', String(PRACTICE_ITEMS.length))}
        </Badge>
        <Badge variant="neutral" size="sm">
          {copy.practiceConstructed}
        </Badge>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <article className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
          <div className="flex items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint font-serif text-[16px] text-accent-strong"
              aria-hidden="true"
            >
              {item.post.displayName.slice(0, 1)}
            </span>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-foreground">{item.post.displayName}</p>
              <p className="text-[12.5px] text-muted-foreground">{item.post.handle}</p>
            </div>
          </div>
          <p className="mt-4 text-[11.5px] uppercase tracking-[0.14em] text-muted-foreground">{item.post.context}</p>
          <p className="mt-2 whitespace-pre-wrap break-words text-[16px] leading-relaxed text-foreground">
            {item.post.text}
          </p>
        </article>

        <div className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
          <label htmlFor="practice-answer" className="block text-[13px] font-semibold text-foreground">
            {copy.practicePick}
          </label>
          <select
            id="practice-answer"
            value={selected}
            onChange={(event) => {
              setSelected(event.target.value)
              setChecked(false)
            }}
            disabled={checked}
            className="mt-2 h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-[14px] text-foreground hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-70"
          >
            <option value="" disabled>
              {copy.practicePick}
            </option>
            {TECHNIQUES.map((technique) => (
              <option key={technique.id} value={technique.id}>
                {technique.name}
              </option>
            ))}
            <option value="credible">{copy.practiceLabels.credible}</option>
            <option value="unclear">{copy.practiceLabels.unclear}</option>
          </select>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {!checked ? (
              <Button type="button" size="sm" onClick={check} disabled={!selected}>
                <ShieldQuestion className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.practiceCheck}
              </Button>
            ) : (
              <Button type="button" size="sm" onClick={next}>
                {isLast ? <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                {isLast ? copy.practiceRestart : copy.practiceNext}
                {!isLast ? <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
              </Button>
            )}
            {index > 0 ? (
              <Button type="button" variant="ghost" size="sm" onClick={restart}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.practiceRestart}
              </Button>
            ) : null}
          </div>

          {checked ? (
            <div role="status" aria-live="polite" className="mt-4 border-t border-border pt-4">
              <p className="flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
                {correct ? (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent text-accent-foreground" aria-hidden="true">
                    <Check className="h-3 w-3" />
                  </span>
                ) : (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-surface-muted text-foreground" aria-hidden="true">
                    i
                  </span>
                )}
                {correct ? copy.practiceCorrect : `${copy.practiceDifferent} ${answerLabel(item.answer, copy)}.`}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/85">
                <span className="font-semibold text-foreground">{copy.practiceExplanation}:</span> {item.explanation}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
