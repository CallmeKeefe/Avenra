'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Trash2 } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { EmptyState, LoadingState } from '@/components/EmptyState'
import { PageHeader } from '@/components/PageHeader'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { deleteSession, getAllSessions } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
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
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <PageHeader
            eyebrow={t('libraryPage.eyebrow')}
            title={t('libraryPage.title')}
            description={t('libraryPage.lead')}
          />
          <Link
            href="/workspace/new"
            className={buttonStyles({ variant: 'primary', size: 'md', className: 'hidden shrink-0 sm:inline-flex' })}
          >
            {t('navigation.newInquiry')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <TemporaryNotice className="mt-8 max-w-3xl" title={t('libraryPage.temporaryTitle')} />

        <p role="status" className="sr-only">
          {announcement}
        </p>
        {actionError ? (
          <p
            role="alert"
            className="mt-4 inline-flex rounded-[10px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3 py-2 text-[13px] font-medium text-[hsl(var(--evidence-contradicted-text))]"
          >
            {actionError}
          </p>
        ) : null}

        <div className="mt-8">
          {status === 'loading' ? (
            <LoadingState label={t('libraryPage.loading')} rows={3} />
          ) : status === 'error' ? (
            <div className="rounded-[18px] border border-border bg-surface p-8 text-center shadow-paper">
              <p className="text-[15px] font-medium text-foreground">{t('libraryPage.errorTitle')}</p>
              <Button variant="secondary" size="sm" className="mt-4" onClick={() => void loadSessions()}>
                {t('common.retry')}
              </Button>
            </div>
          ) : sessions.length === 0 ? (
            <EmptyState
              tone="ink"
              icon={BookOpen}
              title={t('libraryPage.emptyTitle')}
              body={t('libraryPage.emptyBody')}
              action={
                <Link href="/workspace/new" className={buttonStyles({ variant: 'primary', size: 'lg' })}>
                  {t('libraryPage.startAction')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          ) : (
            <ul className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
              {sessions.map((session, index) => {
                const tone = STAGE_TONE[session.currentStage]
                const confirming = confirmId === session.id
                return (
                  <li key={session.id} className={cn(index > 0 && 'border-t border-border')}>
                    <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-3 px-4 py-5 sm:px-6">
                      <div className="flex min-w-0 flex-1 basis-[16rem] gap-3.5">
                        <span
                          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-[14px] tabular-nums sm:flex"
                          style={{ backgroundColor: tone.soft, color: tone.color }}
                          aria-hidden="true"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="min-w-0 break-words font-serif text-[1.3rem] leading-snug text-foreground">
                              <Link
                                href={`/workspace/${session.id}`}
                                className="rounded-md underline-offset-4 hover:text-accent-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                              >
                                {session.title}
                              </Link>
                            </h2>
                            {session.completed ? (
                              <Badge variant="teal" size="sm">
                                {t('libraryPage.completedBadge')}
                              </Badge>
                            ) : null}
                          </div>
                          <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: tone.color }}
                                aria-hidden="true"
                              />
                              {t(`stages.${session.currentStage}`)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatRelative(session.updatedAt, language)}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
                        {confirming ? (
                          <div className="flex w-full flex-wrap items-center gap-2 rounded-[12px] border border-border bg-surface-muted p-2 sm:w-auto">
                            <span className="px-1.5 text-[12.5px] font-medium text-foreground">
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
                              className={buttonStyles({ variant: 'primary', size: 'sm', className: 'flex-1 sm:flex-none' })}
                            >
                              {t('libraryPage.open')}
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Button
                              variant="ghost"
                              size="sm"
                              aria-label={`${t('libraryPage.delete')}: ${session.title}`}
                              onClick={() => {
                                setActionError(null)
                                setConfirmId(session.id)
                              }}
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                              <span className="sm:hidden">{t('libraryPage.delete')}</span>
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  )
}
