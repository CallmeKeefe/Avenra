'use client'

import { useState } from 'react'
import { ArrowRight, BookOpen, Check } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { ArenaFlow } from '@/components/arena/ArenaFlow'
import { ArenaRevisitPanel } from '@/components/arena/ArenaRevisitPanel'
import { ARENA_CASES, ARENA_MODES, type ArenaMode } from '@/lib/opinion-arena'
import { useFeatureText } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface ActiveArena {
  caseId: string
  mode: ArenaMode
}

export default function ArenaView() {
  const { copy: text, language } = useFeatureText()
  const copy = text.arena
  const [mode, setMode] = useState<ArenaMode>('independent-first')
  const [active, setActive] = useState<ActiveArena | null>(null)

  const activeCase = active ? ARENA_CASES.find((item) => item.id === active.caseId) : undefined

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        {activeCase && active ? (
          <ArenaFlow
            key={`${activeCase.id}-${active.mode}`}
            arenaCase={activeCase}
            mode={active.mode}
            copy={copy}
            difficultyLabel={text.difficulty[activeCase.difficulty]}
            onExit={() => setActive(null)}
          />
        ) : (
          <>
            <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead} />

            <div className="mt-7 grid max-w-4xl gap-3">
              <Notice tone="privacy" icon={<BookOpen className="h-4 w-4" />}>
                {copy.curatedNotice}
              </Notice>
              {language === 'id' ? <Notice>{text.common.contentLanguageNote}</Notice> : null}
              <TemporaryNotice compact />
            </div>

            <fieldset className="mt-10">
              <legend className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {copy.chooseMode}
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ARENA_MODES.map((option) => {
                  const meta = copy.modes[option]
                  const checked = mode === option
                  const optionId = `arena-mode-${option}`
                  return (
                    <label
                      key={option}
                      htmlFor={optionId}
                      className={cn(
                        'relative flex cursor-pointer flex-col rounded-[16px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background',
                        checked
                          ? 'border-accent bg-violet-tint shadow-paper'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                      )}
                    >
                      <input
                        id={optionId}
                        type="radio"
                        name="arena-mode"
                        checked={checked}
                        onChange={() => setMode(option)}
                        className="sr-only"
                      />
                      <span className="flex items-start justify-between gap-2">
                        <span className={cn('text-[14px] font-semibold', checked ? 'text-accent-strong' : 'text-foreground')}>
                          {meta.label}
                        </span>
                        <span
                          className={cn(
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                            checked ? 'border-accent bg-accent text-accent-foreground' : 'border-border-strong bg-surface'
                          )}
                          aria-hidden="true"
                        >
                          {checked ? <Check className="h-3 w-3" /> : null}
                        </span>
                      </span>
                      <span className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{meta.description}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            <section className="mt-12" aria-labelledby="arena-library-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id="arena-library-heading" className="font-serif text-[1.9rem] leading-tight text-foreground sm:text-[2.2rem]">
                    {copy.libraryTitle}
                  </h2>
                  <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{copy.libraryHelp}</p>
                </div>
                <p className="text-[12px] text-muted-foreground">
                  {copy.modes[mode].label} · {ARENA_CASES.length}
                </p>
              </div>

              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {ARENA_CASES.map((arenaCase, index) => (
                  <li key={arenaCase.id} className="flex">
                    <article className="flex w-full flex-col rounded-[20px] border border-border bg-surface p-5 shadow-paper transition-shadow hover:shadow-lift sm:p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-[13px] italic text-muted-foreground">
                          {copy.caseLabel.replace('{number}', String(index + 1))}
                        </span>
                        <Badge variant="outline" size="sm">
                          {text.difficulty[arenaCase.difficulty]}
                        </Badge>
                      </div>
                      <h3 className="mt-3 text-balance font-serif text-[1.55rem] leading-[1.12] text-foreground">
                        {arenaCase.question}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-foreground/80">{copy.objectiveLabel}:</span>{' '}
                        {arenaCase.learningObjective}
                      </p>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                        <span className="text-[12px] text-muted-foreground">{copy.focalClaim} · “{arenaCase.claim}”</span>
                      </div>
                      <div className="mt-3">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => {
                            setActive({ caseId: arenaCase.id, mode })
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                        >
                          {copy.start}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>

            <ArenaRevisitPanel copy={copy} />
          </>
        )}
      </div>
    </AppShell>
  )
}
