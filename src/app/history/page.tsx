'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getAllSessions, deleteSession, type LearningSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { formatDistanceToNow } from 'date-fns'

export default function HistoryPage() {
  const { t } = useTranslation()
  const [sessions, setSessions] = useState<LearningSession[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    loadSessions()
  }, [])

  async function loadSessions() {
    setLoading(true)
    try {
      const data = await getAllSessions()
      setSessions(data as LearningSession[])
    } catch (error) {
      console.error('Failed to load sessions:', error)
    }
    setLoading(false)
  }

  async function handleDelete(id: string, title: string) {
    if (!confirm(`${t('feedback.deleteConfirm')}`)) return

    setDeletingId(id)
    try {
      await deleteSession(id)
      setSessions(sessions.filter(s => s.id !== id))
    } catch (error) {
      console.error('Failed to delete session:', error)
      alert(t('feedback.error'))
    }
    setDeletingId(null)
  }

  if (loading) {
    return (
      <main id="main-content" className="flex min-h-screen flex-col">
        <div className="mx-auto max-w-2xl px-4 py-8 md:px-8">
          <h1 className="mb-6 text-3xl font-bold">{t('history.title')}</h1>
          <p className="text-secondary">{t('feedback.loading')}</p>
        </div>
      </main>
    )
  }

  return (
    <main id="main-content" className="flex min-h-screen flex-col">
      <div className="mx-auto max-w-2xl px-4 py-8 md:px-8">
        <h1 className="mb-6 text-3xl font-bold">{t('history.title')}</h1>

        {sessions.length === 0 ? (
          <div className="rounded-lg bg-surface p-8 text-center">
            <p className="mb-4 text-secondary">{t('history.noSessions')}</p>
            <Link
              href="/workspace/new"
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-black hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring transition-colors"
            >
              {t('history.startFirst')}
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map(session => (
              <div
                key={session.id}
                className="rounded-lg bg-surface p-4 flex items-center justify-between"
              >
                <div>
                  <Link href={`/workspace/${session.id}`} className="font-medium hover:text-accent">
                    {session.title}
                  </Link>
                  <p className="text-sm text-secondary">
                    {formatDistanceToNow(new Date(session.updatedAt))}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/workspace/${session.id}`}
                    className="rounded-md bg-subtle px-3 py-1 text-sm hover:bg-border transition-colors"
                  >
                    {t('buttons.view')}
                  </Link>
                  <button
                    onClick={() => handleDelete(session.id, session.title)}
                    disabled={deletingId === session.id}
                    className="rounded-md bg-red-900/20 px-3 py-1 text-sm text-red-400 hover:bg-red-900/30 disabled:opacity-50 transition-colors"
                  >
                    {deletingId === session.id ? t('buttons.delete') : t('buttons.delete')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}