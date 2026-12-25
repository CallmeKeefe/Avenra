'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { getAllSessions, deleteSession } from '@/lib/db'
import type { SessionMetadata } from '@/types/session'
import { useTranslation } from '@/lib/i18n/use-translation'
import { formatDistanceToNow } from 'date-fns'

export default function HistoryPage() {
  const { t, language, setLanguage } = useTranslation()
  const [sessions, setSessions] = useState<SessionMetadata[]>([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [showLangMenu, setShowLangMenu] = useState(false)

  useEffect(() => {
    loadSessions()
  }, [])

  async function loadSessions() {
    setLoading(true)
    try {
      const data = await getAllSessions()
      setSessions(data)
    } catch (error) {
      console.error('Failed to load sessions:', error)
    }
    setLoading(false)
  }

  async function handleDelete(id: string) {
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
      {/* Language Toggle */}
      <div className="absolute top-4 right-4">
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="rounded-full bg-subtle px-3 py-1.5 text-sm text-foreground hover:bg-border focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="Change language"
          >
            {language === 'en' ? 'EN' : 'ID'}
          </button>
          {showLangMenu && (
            <div className="absolute right-0 mt-2 rounded-md bg-subtle border border-border shadow-lg z-10">
              <button
                onClick={() => { setLanguage('en'); setShowLangMenu(false); }}
                className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-border ${language === 'en' ? 'bg-accent text-background' : 'text-foreground'}`}
              >
                English
              </button>
              <button
                onClick={() => { setLanguage('id'); setShowLangMenu(false); }}
                className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-border ${language === 'id' ? 'bg-accent text-background' : 'text-foreground'}`}
              >
                Bahasa Indonesia
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8 md:px-8">
        <h1 className="mb-6 text-3xl font-bold">{t('history.title')}</h1>

        {sessions.length === 0 ? (
          <div className="rounded-lg bg-surface p-8 text-center">
            <p className="mb-4 text-secondary">{t('history.noSessions')}</p>
            <Link
              href="/workspace/new"
              className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-foreground hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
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
                    onClick={() => handleDelete(session.id)}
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