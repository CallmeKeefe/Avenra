'use client'

import { useMemo, useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Database,
  Download,
  MessagesSquare,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Button, buttonStyles } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { EmptyState } from '@/components/EmptyState'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Textarea } from '@/components/Textarea'
import { MemoryCard } from '@/components/memory/MemoryCard'
import { MemoryComposer } from '@/components/memory/MemoryComposer'
import {
  MEMORY_LINK_KINDS,
  MEMORY_CONTENT_MAX,
  memoryMatchesQuery,
  type CreateMemoryInput,
  type MemoryCorrectionRecord,
  type MemoryLinkKind,
  type MemoryLinkRecord,
  type MemoryRecord,
} from '@/lib/memory'
import { useFeatureText, useTranslation } from '@/lib/i18n/use-translation'

export interface MemoryEntry {
  memory: MemoryRecord
  corrections: MemoryCorrectionRecord[]
}

interface MemoryViewProps {
  authenticated: boolean
  userEmail?: string
  initialMemories?: MemoryEntry[]
  initialLinks?: MemoryLinkRecord[]
}

type MemoryFilter = 'all' | 'active' | 'paused'

type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string; status: number }

async function request<T>(url: string, init?: RequestInit): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    })
    const raw = await response.text()
    let data: unknown = null
    try {
      data = raw ? JSON.parse(raw) : null
    } catch {
      data = null
    }
    if (!response.ok) {
      const code =
        data && typeof data === 'object' && 'error' in data ? String((data as { error: unknown }).error) : 'server_error'
      return { ok: false, error: code, status: response.status }
    }
    return { ok: true, data: data as T }
  } catch {
    return { ok: false, error: 'network', status: 0 }
  }
}

export default function MemoryView({
  authenticated,
  userEmail,
  initialMemories = [],
  initialLinks = [],
}: MemoryViewProps) {
  const { t } = useTranslation()
  const { copy } = useFeatureText()
  const text = copy.memory

  const [entries, setEntries] = useState<MemoryEntry[]>(initialMemories)
  const [links, setLinks] = useState<MemoryLinkRecord[]>(initialLinks)
  const [filter, setFilter] = useState<MemoryFilter>('all')
  const [query, setQuery] = useState('')
  const [composerPending, setComposerPending] = useState(false)
  const [composerError, setComposerError] = useState<string | null>(null)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [banner, setBanner] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState('')

  const [editTarget, setEditTarget] = useState<MemoryRecord | null>(null)
  const [editContent, setEditContent] = useState('')
  const [editReason, setEditReason] = useState('')
  const [editError, setEditError] = useState<string | null>(null)

  const [linkTarget, setLinkTarget] = useState<MemoryRecord | null>(null)
  const [linkToId, setLinkToId] = useState('')
  const [linkKind, setLinkKind] = useState<MemoryLinkKind>('related_to')
  const [linkError, setLinkError] = useState<string | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<MemoryRecord | null>(null)

  const memoriesById = useMemo(
    () => new Map(entries.map((entry) => [entry.memory.id, entry.memory])),
    [entries]
  )

  const counts = useMemo(
    () => ({
      all: entries.length,
      active: entries.filter((entry) => entry.memory.status === 'active').length,
      paused: entries.filter((entry) => entry.memory.status !== 'active').length,
    }),
    [entries]
  )

  const isSearching = query.trim().length > 0
  const visibleEntries = entries.filter((entry) => {
    const matchesStatus =
      filter === 'all'
        ? true
        : filter === 'active'
          ? entry.memory.status === 'active'
          : entry.memory.status !== 'active'
    return matchesStatus && memoryMatchesQuery(entry.memory.content, query)
  })

  const errorText = (code: string, status: number) => {
    if (status === 401 || code === 'unauthorized') return text.errorUnauthorized
    if (code === 'invalid_content') return text.errorInvalidContent
    if (code === 'memory_limit_reached') return text.errorLimit
    return text.errorGeneric
  }

  const replaceEntry = (memory: MemoryRecord, correction?: MemoryCorrectionRecord | null) => {
    setEntries((current) =>
      current.map((entry) =>
        entry.memory.id === memory.id
          ? {
              memory,
              corrections: correction ? [correction, ...entry.corrections] : entry.corrections,
            }
          : entry
      )
    )
  }

  const refresh = async () => {
    setRefreshing(true)
    setBanner(null)
    const result = await request<{ memories: MemoryEntry[]; links: MemoryLinkRecord[] }>('/api/memories')
    setRefreshing(false)
    if (!result.ok) {
      setBanner(errorText(result.error, result.status))
      return
    }
    setEntries(result.data.memories)
    setLinks(result.data.links)
    setStatusMessage(text.refresh)
  }

  const handleCreate = async (input: CreateMemoryInput): Promise<boolean> => {
    setComposerPending(true)
    setComposerError(null)
    const result = await request<{ memory: MemoryRecord }>('/api/memories', {
      method: 'POST',
      body: JSON.stringify(input),
    })
    setComposerPending(false)
    if (!result.ok) {
      setComposerError(errorText(result.error, result.status))
      return false
    }
    setEntries((current) => [{ memory: result.data.memory, corrections: [] }, ...current])
    setStatusMessage(`${text.save}: ${result.data.memory.content.slice(0, 60)}`)
    return true
  }

  const handleTogglePermission = async (memory: MemoryRecord) => {
    setPendingId(memory.id)
    setBanner(null)
    const nextPermission = memory.permission === 'companion_allowed' ? 'companion_blocked' : 'companion_allowed'
    const result = await request<{ memory: MemoryRecord }>(`/api/memories/${memory.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ permission: nextPermission }),
    })
    setPendingId(null)
    if (!result.ok) {
      setBanner(errorText(result.error, result.status))
      return
    }
    replaceEntry(result.data.memory)
    setStatusMessage(
      result.data.memory.permission === 'companion_allowed' ? text.permissionAllowed : text.permissionBlocked
    )
  }

  const handleToggleStatus = async (memory: MemoryRecord) => {
    setPendingId(memory.id)
    setBanner(null)
    const nextStatus = memory.status === 'active' ? 'excluded' : 'active'
    const result = await request<{ memory: MemoryRecord }>(`/api/memories/${memory.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: nextStatus }),
    })
    setPendingId(null)
    if (!result.ok) {
      setBanner(errorText(result.error, result.status))
      return
    }
    replaceEntry(result.data.memory)
    setStatusMessage(result.data.memory.status === 'excluded' ? text.statusArchived : text.statusActive)
  }

  const openEdit = (memory: MemoryRecord) => {
    setEditTarget(memory)
    setEditContent(memory.content)
    setEditReason('')
    setEditError(null)
  }

  const handleEditSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!editTarget) return
    const content = editContent.trim()
    if (content.length < 3) {
      setEditError(text.errorInvalidContent)
      return
    }
    setPendingId(editTarget.id)
    setEditError(null)
    const result = await request<{ memory: MemoryRecord; correction: MemoryCorrectionRecord | null }>(
      `/api/memories/${editTarget.id}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ content, reason: editReason.trim() || undefined }),
      }
    )
    setPendingId(null)
    if (!result.ok) {
      setEditError(errorText(result.error, result.status))
      return
    }
    replaceEntry(result.data.memory, result.data.correction)
    setEditTarget(null)
    setStatusMessage(text.saveChanges)
  }

  const openLink = (memory: MemoryRecord) => {
    const others = entries.filter((entry) => entry.memory.id !== memory.id)
    setLinkTarget(memory)
    setLinkToId(others[0]?.memory.id ?? '')
    setLinkKind('related_to')
    setLinkError(null)
  }

  const handleLinkSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!linkTarget || !linkToId) return
    setPendingId(linkTarget.id)
    setLinkError(null)
    const result = await request<{ link: MemoryLinkRecord }>('/api/memories/links', {
      method: 'POST',
      body: JSON.stringify({ fromMemoryId: linkTarget.id, toMemoryId: linkToId, kind: linkKind }),
    })
    setPendingId(null)
    if (!result.ok) {
      setLinkError(errorText(result.error, result.status))
      return
    }
    setLinks((current) =>
      current.some((item) => item.id === result.data.link.id) ? current : [result.data.link, ...current]
    )
    setLinkTarget(null)
    setStatusMessage(text.linkCreate)
  }

  const handleUnlink = async (link: MemoryLinkRecord) => {
    setBanner(null)
    const result = await request<{ deleted: boolean }>(`/api/memories/links/${link.id}`, { method: 'DELETE' })
    if (!result.ok) {
      setBanner(errorText(result.error, result.status))
      return
    }
    setLinks((current) => current.filter((item) => item.id !== link.id))
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return
    setPendingId(deleteTarget.id)
    setBanner(null)
    const result = await request<{ deleted: boolean }>(`/api/memories/${deleteTarget.id}`, { method: 'DELETE' })
    setPendingId(null)
    if (!result.ok) {
      setBanner(errorText(result.error, result.status))
      setDeleteTarget(null)
      return
    }
    setEntries((current) => current.filter((entry) => entry.memory.id !== deleteTarget.id))
    setLinks((current) =>
      current.filter((link) => link.fromMemoryId !== deleteTarget.id && link.toMemoryId !== deleteTarget.id)
    )
    setDeleteTarget(null)
    setStatusMessage(text.deleteConfirm)
  }

  const handleExport = async () => {
    setExporting(true)
    setBanner(null)
    try {
      const response = await fetch('/api/memories/export')
      if (!response.ok) {
        setBanner(response.status === 401 ? text.errorUnauthorized : text.errorGeneric)
        return
      }
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `avenra-memory-export-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
    } catch {
      setBanner(text.errorGeneric)
    } finally {
      setExporting(false)
    }
  }

  if (!authenticated) {
    return (
      <AppShell>
        <div className="mx-auto w-full max-w-[1080px] px-4 pb-14 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-20 lg:pt-12">
          <PageHeader eyebrow={text.eyebrow} title={text.title} description={text.lead} />
          <div className="mt-10 max-w-2xl rounded-[22px] border border-border bg-surface p-6 shadow-paper sm:p-8">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-violet-tint text-accent-strong"
              aria-hidden="true"
            >
              <Database className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-[1.65rem] leading-tight text-foreground">{text.signedOutTitle}</h2>
            <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-muted-foreground">{text.signedOutBody}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href="/sign-in" className={buttonStyles({ variant: 'primary', size: 'md' })}>
                {text.signIn}
              </Link>
              <Link href="/sign-up" className={buttonStyles({ variant: 'secondary', size: 'md' })}>
                {text.createAccount}
              </Link>
            </div>
          </div>
        </div>
      </AppShell>
    )
  }

  const linkCandidates = linkTarget
    ? entries.filter((entry) => entry.memory.id !== linkTarget.id)
    : []

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-14 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-20 lg:pt-12">
        <PageHeader eyebrow={text.eyebrow} title={text.title} description={text.lead}>
          {userEmail ? (
            <p className="mt-4 text-[12.5px] text-muted-foreground">
              {copy.auth.signedInAs} <span className="font-medium text-foreground">{userEmail}</span>
            </p>
          ) : null}
        </PageHeader>

        <div
          aria-live="polite"
          role="status"
          className={statusMessage ? 'sr-only' : undefined}
        >
          {statusMessage}
        </div>

        {banner ? (
          <Notice tone="warning" className="mt-6 max-w-3xl" title={text.errorGeneric}>
            {banner}
          </Notice>
        ) : null}

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-10">
          <div className="flex flex-col gap-6">
            <MemoryComposer pending={composerPending} error={composerError} onCreate={handleCreate} />

            <section aria-labelledby="memory-list-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 id="memory-list-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
                    {text.listTitle}
                  </h2>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">
                    {text.countLabel.replace('{count}', String(counts.all))}
                  </p>
                </div>
                <div role="group" aria-label={text.listTitle} className="inline-flex rounded-[12px] border border-border bg-surface p-1">
                  {(['all', 'active', 'paused'] as const).map((value) => {
                    const label =
                      value === 'all' ? text.filterAll : value === 'active' ? text.filterActive : text.filterPaused
                    const selected = filter === value
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setFilter(value)}
                        aria-pressed={selected}
                        className={
                          selected
                            ? 'rounded-[9px] bg-ink px-3 py-1.5 text-[12.5px] font-medium text-ink-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                            : 'rounded-[9px] px-3 py-1.5 text-[12.5px] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                        }
                      >
                        {label}
                        <span className="ml-1.5 text-[11px] opacity-70">{counts[value]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:max-w-sm">
                  <label htmlFor="memory-search" className="sr-only">
                    {text.searchLabel}
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="memory-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' && query) {
                        event.preventDefault()
                        setQuery('')
                      }
                    }}
                    placeholder={text.searchPlaceholder}
                    autoComplete="off"
                    className="pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label={text.searchClear}
                      className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                {isSearching ? (
                  <p role="status" aria-live="polite" className="text-[12.5px] text-muted-foreground">
                    {visibleEntries.length === 1
                      ? text.searchResultsOne
                      : text.searchResults.replace('{count}', String(visibleEntries.length))}
                  </p>
                ) : null}
              </div>

              {visibleEntries.length === 0 ? (
                <div className="mt-4">
                  <EmptyState
                    icon={Database}
                    title={
                      entries.length === 0
                        ? text.emptyTitle
                        : isSearching
                          ? text.searchEmptyTitle
                          : text.emptyFiltered
                    }
                    body={
                      entries.length === 0
                        ? text.emptyBody
                        : isSearching
                          ? text.searchEmptyBody
                          : text.pausedNote
                    }
                    action={
                      isSearching && entries.length > 0 ? (
                        <Button variant="secondary" size="sm" onClick={() => setQuery('')}>
                          {text.searchClear}
                        </Button>
                      ) : undefined
                    }
                  />
                </div>
              ) : (
                <ul className="mt-4 flex flex-col gap-4">
                  {visibleEntries.map((entry) => (
                    <li key={entry.memory.id}>
                      <MemoryCard
                        memory={entry.memory}
                        corrections={entry.corrections}
                        links={links}
                        memoriesById={memoriesById}
                        pending={pendingId === entry.memory.id}
                        onTogglePermission={handleTogglePermission}
                        onToggleStatus={handleToggleStatus}
                        onEdit={openEdit}
                        onLink={openLink}
                        onDelete={setDeleteTarget}
                        onUnlink={handleUnlink}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <aside aria-label={text.privacyNote} className="flex flex-col gap-4">
            <Notice tone="privacy" icon={<ShieldCheck className="h-4 w-4" />}>
              {text.privacyNote}
            </Notice>

            <section className="rounded-[18px] border border-border bg-surface p-5 shadow-paper">
              <h2 className="font-serif text-[1.3rem] leading-tight text-foreground">{text.exportTitle}</h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{text.exportBody}</p>
              <div className="mt-4 flex flex-col gap-2">
                <Button variant="secondary" size="sm" onClick={handleExport} disabled={exporting}>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {exporting ? text.exporting : text.exportAction}
                </Button>
                <Button variant="ghost" size="sm" onClick={refresh} disabled={refreshing}>
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  {text.refresh}
                </Button>
                <Link href="/companion" className={buttonStyles({ variant: 'quiet', size: 'sm', className: 'justify-between' })}>
                  <span className="inline-flex items-center gap-1.5">
                    <MessagesSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.auth.openCompanion}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <Dialog
        open={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        variant="dialog"
        title={text.editTitle}
        description={text.editBody}
        closeLabel={t('common.close')}
      >
        <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="memory-edit-content" className="text-[13px] font-medium text-foreground">
              {text.editContentLabel}
            </label>
            <Textarea
              id="memory-edit-content"
              value={editContent}
              onChange={(event) => setEditContent(event.target.value)}
              maxLength={MEMORY_CONTENT_MAX}
              rows={4}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="memory-edit-reason" className="text-[13px] font-medium text-foreground">
              {text.reasonLabel}
            </label>
            <Textarea
              id="memory-edit-reason"
              value={editReason}
              onChange={(event) => setEditReason(event.target.value)}
              placeholder={text.reasonPlaceholder}
              maxLength={280}
              rows={2}
            />
          </div>
          {editError ? (
            <p role="alert" className="text-[13px] text-[hsl(var(--evidence-contradicted-text))]">
              {editError}
            </p>
          ) : null}
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditTarget(null)}>
              {text.cancel}
            </Button>
            <Button type="submit" size="sm" disabled={Boolean(pendingId) || editContent.trim().length < 3}>
              {text.saveChanges}
            </Button>
          </div>
        </form>
      </Dialog>

      <Dialog
        open={Boolean(linkTarget)}
        onClose={() => setLinkTarget(null)}
        variant="dialog"
        title={text.linkTitle}
        description={text.linkBody}
        closeLabel={t('common.close')}
      >
        {linkCandidates.length === 0 ? (
          <p className="text-[13.5px] leading-relaxed text-muted-foreground">{text.linkNoOthers}</p>
        ) : (
          <form onSubmit={handleLinkSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="memory-link-target" className="text-[13px] font-medium text-foreground">
                {text.linkTargetLabel}
              </label>
              <select
                id="memory-link-target"
                value={linkToId}
                onChange={(event) => setLinkToId(event.target.value)}
                className="h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-[14px] text-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {linkCandidates.map((entry) => (
                  <option key={entry.memory.id} value={entry.memory.id}>
                    {entry.memory.content.slice(0, 90)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="memory-link-kind" className="text-[13px] font-medium text-foreground">
                {text.linkKindLabel}
              </label>
              <select
                id="memory-link-kind"
                value={linkKind}
                onChange={(event) => setLinkKind(event.target.value as MemoryLinkKind)}
                className="h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-[14px] text-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {MEMORY_LINK_KINDS.map((kind) => (
                  <option key={kind} value={kind}>
                    {text.linkKinds[kind]}
                  </option>
                ))}
              </select>
            </div>
            {linkError ? (
              <p role="alert" className="text-[13px] text-[hsl(var(--evidence-contradicted-text))]">
                {linkError}
              </p>
            ) : null}
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setLinkTarget(null)}>
                {text.cancel}
              </Button>
              <Button type="submit" size="sm" disabled={Boolean(pendingId)}>
                {text.linkCreate}
              </Button>
            </div>
          </form>
        )}
      </Dialog>

      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        variant="dialog"
        title={text.deleteTitle}
        description={text.deleteBody}
        closeLabel={t('common.close')}
      >
        <div className="flex flex-col gap-4">
          <p className="whitespace-pre-line break-words rounded-[12px] border border-border bg-surface-muted/60 px-3.5 py-3 text-[14px] leading-relaxed text-foreground">
            {deleteTarget?.content}
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(null)}>
              {text.cancel}
            </Button>
            <Button variant="danger" size="sm" onClick={handleDeleteConfirm} disabled={Boolean(pendingId)}>
              {text.deleteConfirm}
            </Button>
          </div>
        </div>
      </Dialog>
    </AppShell>
  )
}
