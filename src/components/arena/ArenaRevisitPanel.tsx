'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, History, RotateCcw } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Textarea } from '@/components/Textarea'
import { getAllSessionsDetailed, updateSession } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { appendArenaRevisit } from '@/lib/opinion-arena'
import type { FeatureText } from '@/lib/i18n/feature-text'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { LearningSession } from '@/types/session'

interface ArenaRevisitPanelProps {
  copy: FeatureText['arena']
}

export function ArenaRevisitPanel({ copy }: ArenaRevisitPanelProps) {
  const { t, language } = useTranslation()
  const [sessions, setSessions] = useState<LearningSession[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [openId, setOpenId] = useState<string | null>(null)
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [hints, setHints] = useState<Record<string, string>>({})
  const [savingId, setSavingId] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const all = await getAllSessionsDetailed()
      setSessions(all.filter((session) => session.origin === 'opinion-arena'))
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load Arena conclusions for revision:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const saveRevisit = async (session: LearningSession) => {
    const note = (notes[session.id] ?? '').trim()
    if (!note) {
      setHints((current) => ({ ...current, [session.id]: copy.revisitNeedNote }))
      return
    }
    setSavingId(session.id)
    setHints((current) => ({ ...current, [session.id]: '' }))
    try {
      const reflect = appendArenaRevisit(session.reflect, note)
      await updateSession(session.id, { reflect })
      setNotes((current) => ({ ...current, [session.id]: '' }))
      setOpenId(null)
      setHints((current) => ({ ...current, [session.id]: copy.revisitSaved }))
      await load()
    } catch (error) {
      console.error('[v0] Failed to add belief-revision note:', error)
      setHints((current) => ({ ...current, [session.id]: copy.saveError }))
    } finally {
      setSavingId(null)
    }
  }

  return (
    <section aria-labelledby="arena-revisit-heading" className="mt-16 border-t border-border pt-10 sm:mt-20">
      <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
        <History className="h-4 w-4" aria-hidden="true" />
        {copy.revisitEyebrow}
      </p>
      <h2 id="arena-revisit-heading" className="mt-3 font-serif text-[1.9rem] leading-tight text-foreground sm:text-[2.3rem]">
        {copy.revisitTitle}
      </h2>
      <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">{copy.revisitHelp}</p>

      {status === 'loading' ? (
        <p role="status" className="mt-6 text-[13.5px] text-muted-foreground">
          {t('common.loading')}
        </p>
      ) : status === 'error' ? (
        <p role="alert" className="mt-6 text-[13.5px] text-muted-foreground">
          {copy.loadError}
        </p>
      ) : sessions.length === 0 ? (
        <p className="mt-6 max-w-2xl rounded-[16px] border border-dashed border-border bg-surface-muted/40 p-5 text-[13.5px] leading-relaxed text-muted-foreground">
          {copy.revisitEmpty}
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {sessions.map((session) => {
            const shift = session.reflect.positionShift
            const revisits = session.reflect.revisits ?? []
            const isOpen = openId === session.id
            const noteId = `arena-revisit-note-${session.id}`
            return (
              <li key={session.id}>
                <article className="rounded-[18px] border border-border bg-surface p-5 shadow-paper">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="break-words font-serif text-[1.3rem] leading-snug text-foreground">
                        {session.encounter.question || session.title}
                      </h3>
                      <p className="mt-1 text-[12px] text-muted-foreground">
                        {formatRelative(session.updatedAt, language)}
                        {' · '}
                        {copy.revisitCount.replace('{count}', String(revisits.length))}
                      </p>
                    </div>
                    {shift ? (
                      <Badge variant="violet" size="sm">
                        {t(`ledger.positionShift.${shift}`)}
                      </Badge>
                    ) : null}
                  </div>

                  {session.reflect.finalPosition ? (
                    <div className="mt-4 rounded-[14px] bg-surface-muted/60 p-4">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        {copy.revisitFinal}
                      </p>
                      <p className="mt-1.5 whitespace-pre-wrap break-words text-[14px] leading-relaxed text-foreground">
                        {session.reflect.finalPosition}
                      </p>
                    </div>
                  ) : null}

                  {revisits.length > 0 ? (
                    <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
                      {revisits.map((revisit, index) => (
                        <li key={`${revisit.at}-${index}`} className="text-[13.5px] leading-relaxed text-foreground/85">
                          <span className="mr-2 text-[11.5px] text-muted-foreground">{formatRelative(revisit.at, language)}</span>
                          <span className="whitespace-pre-wrap break-words">{revisit.note}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {isOpen ? (
                    <div className="mt-4 border-t border-border pt-4">
                      <label htmlFor={noteId} className="block text-[13px] font-semibold text-foreground">
                        {copy.revisitPrompt}
                      </label>
                      <Textarea
                        id={noteId}
                        rows={3}
                        className="mt-2"
                        value={notes[session.id] ?? ''}
                        onChange={(event) => setNotes((current) => ({ ...current, [session.id]: event.target.value }))}
                        placeholder={copy.revisitPlaceholder}
                      />
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => void saveRevisit(session)}
                          disabled={savingId === session.id}
                        >
                          {copy.revisitSave}
                        </Button>
                        <Button type="button" size="sm" variant="ghost" onClick={() => setOpenId(null)}>
                          {t('common.cancel')}
                        </Button>
                      </div>
                    </div>
                  ) : null}

                  {hints[session.id] ? (
                    <p role="status" className="mt-3 text-[12.5px] font-medium text-accent-strong">
                      {hints[session.id]}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Link
                      href={`/workspace/${session.id}#ledger`}
                      className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                    >
                      {copy.revisitOpen}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : session.id)}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      {copy.revisitAction}
                    </Button>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
