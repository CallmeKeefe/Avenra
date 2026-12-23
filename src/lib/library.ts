import { getSessionDisplayTitle } from '@/lib/session-utils'
import type { LearningSession } from '@/types/session'

export type LibraryItemType = 'session' | 'reflection' | 'note' | 'source'
export type LibraryFilter = 'all' | LibraryItemType

export interface LibraryItem {
  id: string
  type: LibraryItemType
  /** Short heading — a session title, note text or claim. */
  title: string
  /** Supporting excerpt shown under the title. */
  body?: string
  /** Session the item belongs to; used to remove items when a session is deleted. */
  sessionId: string
  sessionTitle: string
  href: string
  updatedAt: string
  sourceUrl?: string
}

function clean(value: string | undefined | null): string {
  return (value ?? '').replace(/\s+/g, ' ').trim()
}

/**
 * Turns in-memory sessions into the flat record list shown in the Knowledge
 * Library. Only content the learner actually recorded is collected.
 */
export function collectLibraryItems(sessions: LearningSession[]): LibraryItem[] {
  const items: LibraryItem[] = []

  for (const session of sessions) {
    const sessionTitle = getSessionDisplayTitle(session)
    const baseHref = `/workspace/${session.id}`

    items.push({
      id: `session-${session.id}`,
      type: 'session',
      title: sessionTitle,
      body: clean(session.encounter.question) || clean(session.encounter.claim) || undefined,
      sessionId: session.id,
      sessionTitle,
      href: baseHref,
      updatedAt: session.updatedAt,
    })

    const reflection = session.reflect
    const finalPosition = clean(reflection.finalPosition)
    const rationale = clean(reflection.finalRationale)
    const insight = reflection.keyInsights?.map(clean).find(Boolean) ?? ''
    const changed = reflection.assumptionsChanged?.map(clean).find(Boolean) ?? ''
    const uncertainty = clean(reflection.remainingUncertainty)
    const transfer = reflection.transferOpportunities?.map(clean).find(Boolean) ?? ''

    if (finalPosition || rationale || insight || changed || uncertainty || transfer) {
      items.push({
        id: `reflection-${session.id}`,
        type: 'reflection',
        title: finalPosition || insight || rationale,
        body: rationale && rationale !== finalPosition ? rationale : insight && insight !== finalPosition ? insight : uncertainty || changed || undefined,
        sessionId: session.id,
        sessionTitle,
        href: `${baseHref}#reflect`,
        updatedAt: session.updatedAt,
      })
    }

    ;(session.investigate.notes ?? []).forEach((note, index) => {
      const content = clean(note.content)
      if (!content) return
      items.push({
        id: `note-${session.id}-${index}`,
        type: 'note',
        title: content,
        sessionId: session.id,
        sessionTitle,
        href: `${baseHref}#investigate`,
        updatedAt: note.timestamp || session.updatedAt,
      })
    })

    ;(session.investigate.sources ?? []).forEach((source, index) => {
      const title = clean(source.title) || clean(source.url)
      if (!title) return
      const excerpt = clean(source.excerpt)
      const relevance = clean(source.relevance)
      const publisher = [clean(source.publisher), clean(source.date)].filter(Boolean).join(' · ')
      const meta = [publisher, relevance || excerpt].filter(Boolean).join(' — ')
      items.push({
        id: `source-${session.id}-${index}`,
        type: 'source',
        title,
        body: meta || undefined,
        sessionId: session.id,
        sessionTitle,
        href: `${baseHref}#investigate`,
        updatedAt: source.retrievedAt || session.updatedAt,
        sourceUrl: clean(source.url) || undefined,
      })
    })
  }

  return items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export function filterLibraryItems(
  items: LibraryItem[],
  filters: { query?: string; type?: LibraryFilter }
): LibraryItem[] {
  const query = filters.query?.trim().toLowerCase() ?? ''
  const terms = query ? query.split(/\s+/) : []
  const type = filters.type ?? 'all'
  return items.filter((item) => {
    if (type !== 'all' && item.type !== type) return false
    if (terms.length === 0) return true
    const haystack = [item.title, item.body ?? '', item.sessionTitle, item.type].join(' ').toLowerCase()
    return terms.every((term) => haystack.includes(term))
  })
}

export function countLibraryItems(items: LibraryItem[]): Record<LibraryFilter, number> {
  const counts: Record<LibraryFilter, number> = {
    all: items.length,
    session: 0,
    reflection: 0,
    note: 0,
    source: 0,
  }
  for (const item of items) {
    counts[item.type] += 1
  }
  return counts
}
