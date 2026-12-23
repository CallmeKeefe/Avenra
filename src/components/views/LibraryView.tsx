'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Trash2 } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Button, buttonStyles } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { deleteSession, getAllSessions } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { SessionMetadata } from '@/types/session'

export default function LibraryView() {
  const { t, language } = useTranslation()
  const [sessions, setSessions] = useState<SessionMetadata[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)

  const loadSessions = useCallback(async () => {
    setStatus('loading')
    try {
      setSessions(await getAllSessions())
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load sessions:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void loadSessions()
  }, [loadSessions])

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    setActionError(null)
    try {
      await deleteSession(id)
      setSessions((current) => current.filter((session) => session.id !== id))
      setConfirmId(null)
      setAnnouncement(t('libraryPage.deleteDone'))
    } catch (error) {
      console.error('[v0] Failed to delete session:', error)
      setActionError(t('libraryPage.deleteError'))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('libraryPage.eyebrow')}
          title={t('libraryPage.title')}
          description={t('libraryPage.lead')}
        />

        <TemporaryNotice className="mt-6 max-w-3xl" title={t('libraryPage.temporaryTitle')} />

        <p role="status" className="sr-only">
          {announcement}
        </p>
        {actionError ? (
          <p
            role="alert"
            className="mt-4 inline-flex rounded-lg border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3 py-2 text-sm font-medium text-[hsl(var(--evidence-contradicted-text))]"
          >
            {actionError}
          </p>
        ) : null}

        <div className="mt-8">
          {status === 'loading' ? (
            <p role="status" className="text-sm text-muted-foreground">
              {t('libraryPage.loading')}
            </p>
          ) : status === 'error' ? (
            <div className="rounded-2xl border border-border bg-surface p-8 text-center">
              <p className="text-base font-medium text-foreground">{t('libraryPage.errorTitle')}</p>
              <Button variant="secondary" size="sm" className="mt-4" onClick={() => void loadSessions()}>
                {t('common.retry')}
              </Button>
            </div>
          ) : sessions.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border-strong bg-surface-muted px-6 py-14 text-center">
              <span
                className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-accent-strong"
                aria-hidden="true"
              >
                <BookOpen className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl text-foreground">{t('libraryPage.emptyTitle')}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {t('libraryPage.emptyBody')}
              </p>
              <Link
                href="/workspace/new"
                className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-6' })}
              >
                {t('libraryPage.startAction')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {sessions.map((session) => (
                <li
                  key={session.id}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-soft"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="min-w-0 break-words font-serif text-xl leading-snug text-foreground">
                          <Link
                            href={`/workspace/${session.id}`}
                            className="rounded-md underline-offset-4 hover:text-accent-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                          >
                            {session.title}
                          </Link>
                        </h2>
                        {session.completed ? (
                          <span className="inline-flex items-center rounded-full border border-[hsl(var(--evidence-supported-border))] bg-teal-tint px-2 py-0.5 text-xs font-medium text-teal">
                            {t('libraryPage.completedBadge')}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center rounded-full bg-violet-tint px-2 py-0.5 font-medium text-accent-strong">
                          {t(`stages.${session.currentStage}`)}
                        </span>
                        <span>{formatRelative(session.updatedAt, language)}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {confirmId === session.id ? (
                        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-muted p-2">
                          <span className="px-1 text-xs font-medium text-foreground">
                            {t('libraryPage.deleteConfirm')}
                          </span>
                          <Button
                            variant="danger"
                            size="sm"
                            disabled={deletingId === session.id}
                            onClick={() => void handleDelete(session.id)}
                          >
                            {t('libraryPage.delete')}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setConfirmId(null)}
                            disabled={deletingId === session.id}
                          >
                            {t('libraryPage.deleteCancel')}
                          </Button>
                        </div>
                      ) : (
                        <>
                          <Link
                            href={`/workspace/${session.id}`}
                            className={buttonStyles({ variant: 'primary', size: 'sm' })}
                          >
                            {t('libraryPage.open')}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setActionError(null)
                              setConfirmId(session.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                            {t('libraryPage.delete')}
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  )
}
