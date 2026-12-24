'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  BookOpen,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge, type BadgeVariant } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { Input } from '@/components/Input'
import { PageHeader } from '@/components/PageHeader'
import { Skeleton } from '@/components/Skeleton'
import { Tabs, type TabItem } from '@/components/Tabs'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { deleteSession, getAllSessionsDetailed } from '@/lib/db'
import { formatRelative } from '@/lib/format'
import {
  collectLibraryItems,
  countLibraryItems,
  filterLibraryItems,
  type LibraryFilter,
  type LibraryItem,
  type LibraryItemType,
} from '@/lib/library'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

const TYPE_BADGE: Record<LibraryItemType, BadgeVariant> = {
  session: 'outline',
  reflection: 'violet',
  note: 'sand',
  source: 'teal',
}

const TYPE_LABEL_KEY: Record<LibraryItemType, string> = {
  session: 'libraryPage.typeSession',
  reflection: 'libraryPage.typeReflection',
  note: 'libraryPage.typeNote',
  source: 'libraryPage.typeSource',
}

function LibrarySkeleton() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
      {[0, 1, 2].map((row) => (
        <div key={row} className={cn('px-4 py-5 sm:px-6', row > 0 && 'border-t border-border')}>
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-3.5 w-32 rounded-full" />
            <Skeleton className="h-3.5 w-20 rounded-full" />
          </div>
          <Skeleton className="mt-3 h-5 w-3/4 max-w-md" />
          <Skeleton className="mt-2 h-3.5 w-full max-w-lg" />
        </div>
      ))}
    </div>
  )
}

export default function LibraryView() {
  const { t, language } = useTranslation()
  const [sessions, setSessions] = useState<LearningSession[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<LibraryFilter>('all')
  const [confirmId, setConfirmId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)

  const loadSessions = useCallback(async () => {
    setStatus('loading')
    try {
      setSessions(await getAllSessionsDetailed())
      setStatus('ready')
    } catch (error) {
      console.error('[v0] Failed to load sessions:', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    void loadSessions()
  }, [loadSessions])

  const allItems = useMemo(() => collectLibraryItems(sessions), [sessions])
  const counts = useMemo(() => countLibraryItems(allItems), [allItems])
  const visibleItems = useMemo(
    () => filterLibraryItems(allItems, { query, type: typeFilter }),
    [allItems, query, typeFilter]
  )

  const tabItems: TabItem[] = [
    { id: 'all', label: t('libraryPage.filterAll'), count: counts.all },
    { id: 'session', label: t('libraryPage.filterSessions'), count: counts.session },
    { id: 'reflection', label: t('libraryPage.filterReflections'), count: counts.reflection },
    { id: 'note', label: t('libraryPage.filterNotes'), count: counts.note },
    { id: 'source', label: t('libraryPage.filterSources'), count: counts.source },
  ]

  const filtersActive = query.trim() !== '' || typeFilter !== 'all'

  const resetFilters = () => {
    setQuery('')
    setTypeFilter('all')
  }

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

  const renderItem = (item: LibraryItem, index: number) => {
    const isSession = item.type === 'session'
    const confirming = confirmId === item.sessionId && isSession
    return (
      <li key={item.id} className={cn(index > 0 && 'border-t border-border')}>
        <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-3 px-4 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0 flex-1 basis-[18rem]">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12px] text-muted-foreground">
              <Badge variant={TYPE_BADGE[item.type]} size="sm">
                {t(TYPE_LABEL_KEY[item.type])}
              </Badge>
              {!isSession ? (
                <>
                  <span className="inline-flex min-w-0 items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="max-w-[16rem] truncate">{item.sessionTitle}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              ) : null}
              <span>{formatRelative(item.updatedAt, language)}</span>
            </div>

            {isSession ? (
              <h2 className="mt-2 min-w-0 break-words font-serif text-[1.3rem] leading-snug text-foreground">
                <Link
                  href={item.href}
                  className="rounded-md underline-offset-4 hover:text-accent-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {item.title}
                </Link>
              </h2>
            ) : (
              <p className="mt-2 max-w-3xl break-words whitespace-pre-wrap text-[14.5px] font-medium leading-relaxed text-foreground">
                {item.title}
              </p>
            )}

            {item.body ? (
              <p className="mt-1.5 line-clamp-2 max-w-2xl break-words text-[13px] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            ) : null}

            {item.sourceUrl ? (
              <p className="mt-1.5 min-w-0 break-all text-[12px] text-muted-foreground">{item.sourceUrl}</p>
            ) : null}
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
            {isSession ? (
              confirming ? (
                <div className="flex w-full flex-wrap items-center gap-2 rounded-[12px] border border-border bg-surface-muted p-2 sm:w-auto">
                  <span className="px-1.5 text-[12.5px] font-medium text-foreground">
                    {t('libraryPage.deleteConfirm')}
                  </span>
                  <Button
                    variant="danger"
                    size="sm"
                    disabled={deletingId === item.sessionId}
                    onClick={() => void handleDelete(item.sessionId)}
                  >
                    {t('libraryPage.delete')}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmId(null)}
                    disabled={deletingId === item.sessionId}
                  >
                    {t('libraryPage.deleteCancel')}
                  </Button>
                </div>
              ) : (
                <>
                  <Link
                    href={item.href}
                    className={buttonStyles({ variant: 'primary', size: 'sm', className: 'flex-1 sm:flex-none' })}
                  >
                    {t('libraryPage.open')}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`${t('libraryPage.delete')}: ${item.title}`}
                    onClick={() => {
                      setActionError(null)
                      setConfirmId(item.sessionId)
                    }}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span className="sm:hidden">{t('libraryPage.delete')}</span>
                  </Button>
                </>
              )
            ) : (
              <Link
                href={item.href}
                className={buttonStyles({ variant: 'secondary', size: 'sm', className: 'w-full sm:w-auto' })}
              >
                {item.type === 'reflection' ? t('libraryPage.openReflection') : t('libraryPage.openSession')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </li>
    )
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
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
        <p className="mt-2 max-w-3xl text-[12px] leading-relaxed text-muted-foreground">
          {t('libraryPage.savedPrefsNote')}
        </p>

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

        {status === 'ready' && sessions.length > 0 ? (
          <div className="mt-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-sm">
                <label htmlFor="library-search" className="sr-only">
                  {t('libraryPage.searchLabel')}
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="library-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('libraryPage.searchPlaceholder')}
                  className="pl-10 pr-10"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t('libraryPage.resetFilters')}
                    className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <p role="status" className="text-[13px] text-muted-foreground">
                {visibleItems.length === 1
                  ? t('libraryPage.resultsCountOne')
                  : t('libraryPage.resultsCount', { count: visibleItems.length })}
              </p>
            </div>

            <Tabs
              items={tabItems}
              value={typeFilter}
              onChange={(id) => setTypeFilter(id as LibraryFilter)}
              idBase="library-tabs"
              label={t('libraryPage.filterLabel')}
              className="mt-4"
            />
          </div>
        ) : null}

        <div
          className="mt-6 focus-visible:outline-none"
          id={status === 'ready' && sessions.length > 0 ? `library-tabs-panel-${typeFilter}` : undefined}
          role={status === 'ready' && sessions.length > 0 ? 'tabpanel' : undefined}
          aria-labelledby={status === 'ready' && sessions.length > 0 ? `library-tabs-tab-${typeFilter}` : undefined}
          tabIndex={status === 'ready' && sessions.length > 0 ? 0 : undefined}
        >
          {status === 'loading' ? (
            <div role="status">
              <span className="sr-only">{t('libraryPage.loading')}</span>
              <LibrarySkeleton />
            </div>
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
          ) : visibleItems.length === 0 ? (
            <div className="rounded-[20px] border border-dashed border-border-strong bg-surface-muted/50 px-6 py-10 text-center">
              <p className="font-serif text-[1.5rem] leading-snug text-foreground">{t('libraryPage.noMatchesTitle')}</p>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
                {t('libraryPage.noMatchesBody')}
              </p>
              {filtersActive ? (
                <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('libraryPage.resetFilters')}
                </Button>
              ) : null}
            </div>
          ) : (
            <ul className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
              {visibleItems.map((item, index) => renderItem(item, index))}
            </ul>
          )}
        </div>

        <section className="mt-8 flex flex-col gap-4 rounded-[20px] border border-border bg-surface-muted/50 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-accent-strong" aria-hidden="true">
              <BookMarked className="h-[18px] w-[18px]" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-[1.35rem] leading-tight text-foreground">
                  {t('libraryPage.collectionsTitle')}
                </h2>
                <Badge variant="outline" size="sm">
                  {t('libraryPage.collectionsBadge')}
                </Badge>
              </div>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                {t('libraryPage.collectionsBody')}
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  )
}
