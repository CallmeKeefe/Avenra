import { and, count, desc, eq, gt, inArray, isNull, or } from 'drizzle-orm'
import { db } from '@/lib/db/client'
import { memories, memoryCorrections, memoryLinks } from '@/lib/db/schema'
import {
  MEMORY_MAX_PER_USER,
  buildMemoryExport,
  isMemoryLinkKind,
  isMemoryType,
  type CreateMemoryInput,
  type CreateMemoryLinkInput,
  type MemoryCompanionItem,
  type MemoryCorrectionRecord,
  type MemoryLinkKind,
  type MemoryLinkRecord,
  type MemoryRecord,
  type UpdateMemoryInput,
} from '@/lib/memory'

type MemoryRow = typeof memories.$inferSelect
type CorrectionRow = typeof memoryCorrections.$inferSelect
type LinkRow = typeof memoryLinks.$inferSelect

function toIso(value: Date | string | null): string | null {
  if (value === null) return null
  return value instanceof Date ? value.toISOString() : new Date(value).toISOString()
}

function mapMemory(row: MemoryRow): MemoryRecord {
  return {
    id: row.id,
    content: row.content,
    type: isMemoryType(row.type) ? row.type : 'semantic',
    source: row.source === 'profile' || row.source === 'import' ? row.source : 'learner_statement',
    sourceReference: row.sourceReference,
    provenanceLabel: row.provenanceLabel,
    createdAt: toIso(row.createdAt) as string,
    updatedAt: toIso(row.updatedAt) as string,
    lastConfirmedAt: toIso(row.lastConfirmedAt) as string,
    status:
      row.status === 'excluded' || row.status === 'outdated' || row.status === 'expired' ? row.status : 'active',
    confidence:
      row.confidence === 'high' || row.confidence === 'medium' || row.confidence === 'low' ? row.confidence : 'explicit',
    scope: row.scope === 'conversation' || row.scope === 'project' ? row.scope : 'all',
    scopeReference: row.scopeReference,
    permission: row.permission === 'companion_allowed' ? 'companion_allowed' : 'companion_blocked',
    expiresAt: toIso(row.expiresAt),
  }
}

function mapCorrection(row: CorrectionRow): MemoryCorrectionRecord {
  return {
    id: row.id,
    memoryId: row.memoryId,
    previousContent: row.previousContent,
    nextContent: row.nextContent,
    reason: row.reason,
    createdAt: toIso(row.createdAt) as string,
  }
}

function mapLink(row: LinkRow): MemoryLinkRecord {
  return {
    id: row.id,
    fromMemoryId: row.fromMemoryId,
    toMemoryId: row.toMemoryId,
    kind: isMemoryLinkKind(row.kind) ? row.kind : 'related_to',
    createdAt: toIso(row.createdAt) as string,
  }
}

export interface MemoryWithHistory {
  memory: MemoryRecord
  corrections: MemoryCorrectionRecord[]
}

/** Lists every memory owned by the signed-in learner, newest first. */
export async function listMemoriesWithHistory(userId: string): Promise<MemoryWithHistory[]> {
  const rows = await db
    .select()
    .from(memories)
    .where(eq(memories.userId, userId))
    .orderBy(desc(memories.createdAt))

  if (rows.length === 0) return []

  const corrections = await db
    .select()
    .from(memoryCorrections)
    .where(eq(memoryCorrections.userId, userId))
    .orderBy(desc(memoryCorrections.createdAt))

  const byMemory = new Map<string, MemoryCorrectionRecord[]>()
  for (const row of corrections) {
    const list = byMemory.get(row.memoryId) ?? []
    list.push(mapCorrection(row))
    byMemory.set(row.memoryId, list)
  }

  return rows.map((row) => ({
    memory: mapMemory(row),
    corrections: byMemory.get(row.id) ?? [],
  }))
}

export async function listLinks(userId: string): Promise<MemoryLinkRecord[]> {
  const rows = await db
    .select()
    .from(memoryLinks)
    .where(eq(memoryLinks.userId, userId))
    .orderBy(desc(memoryLinks.createdAt))
  return rows.map(mapLink)
}

export async function createMemory(userId: string, input: CreateMemoryInput): Promise<MemoryRecord | null> {
  const [existing] = await db
    .select({ value: count() })
    .from(memories)
    .where(eq(memories.userId, userId))
  if ((existing?.value ?? 0) >= MEMORY_MAX_PER_USER) return null

  const now = new Date()
  const [row] = await db
    .insert(memories)
    .values({
      userId,
      content: input.content,
      type: input.type,
      source: input.source,
      sourceReference: input.sourceReference,
      createdAt: now,
      updatedAt: now,
      lastConfirmedAt: now,
      status: 'active',
      // A memory is only ever explicit: the learner typed it themselves.
      confidence: 'explicit',
      scope: 'all',
      permission: input.permission,
    })
    .returning()

  return mapMemory(row)
}

/**
 * Updates one owned memory and records a correction entry whenever the learner
 * changes the wording. Always scoped by userId, so a foreign id changes nothing.
 */
export async function updateMemory(
  userId: string,
  memoryId: string,
  update: UpdateMemoryInput
): Promise<{ memory: MemoryRecord; correction: MemoryCorrectionRecord | null } | null> {
  return db.transaction(async (tx) => {
    const [existing] = await tx
      .select()
      .from(memories)
      .where(and(eq(memories.id, memoryId), eq(memories.userId, userId)))
      .limit(1)

    if (!existing) return null

    const now = new Date()
    const nextContent = update.content ?? existing.content

    const [updated] = await tx
      .update(memories)
      .set({
        content: nextContent,
        type: update.type ?? existing.type,
        permission: update.permission ?? existing.permission,
        status: update.status ?? existing.status,
        scope: update.scope ?? existing.scope,
        scopeReference:
          update.scopeReference === undefined ? existing.scopeReference : update.scopeReference,
        expiresAt: update.expiresAt === undefined ? existing.expiresAt : update.expiresAt ? new Date(update.expiresAt) : null,
        updatedAt: now,
        lastConfirmedAt: now,
      })
      .where(and(eq(memories.id, memoryId), eq(memories.userId, userId)))
      .returning()

    let correction: MemoryCorrectionRecord | null = null
    if (update.content !== undefined && nextContent !== existing.content) {
      const [row] = await tx
        .insert(memoryCorrections)
        .values({
          memoryId,
          userId,
          previousContent: existing.content,
          nextContent,
          reason: update.reason ?? null,
          createdAt: now,
        })
        .returning()
      correction = mapCorrection(row)
    }

    return { memory: mapMemory(updated), correction }
  })
}

export async function deleteMemory(userId: string, memoryId: string): Promise<boolean> {
  const rows = await db
    .delete(memories)
    .where(and(eq(memories.id, memoryId), eq(memories.userId, userId)))
    .returning({ id: memories.id })
  return rows.length > 0
}

/**
 * Lists the learner's memories that Companion is currently allowed to use,
 * for the Companion page's opt-in panel. Still filtered by the same rules
 * loadCompanionMemories applies when a message is actually sent.
 */
export async function listCompanionReadyMemories(
  userId: string,
  now: Date = new Date()
): Promise<MemoryCompanionItem[]> {
  const rows = await db
    .select()
    .from(memories)
    .where(
      and(
        eq(memories.userId, userId),
        eq(memories.status, 'active'),
        eq(memories.permission, 'companion_allowed'),
        or(isNull(memories.expiresAt), gt(memories.expiresAt, now))
      )
    )
    .orderBy(desc(memories.lastConfirmedAt))
    .limit(30)

  return rows.map((row) => ({ id: row.id, content: row.content, type: mapMemory(row).type }))
}

/**
 * Loads memories a Companion request wants to include. The database — not the
 * request body — decides ownership, status, permission and expiry.
 */
export async function loadCompanionMemories(
  userId: string,
  ids: string[],
  now: Date = new Date()
): Promise<MemoryCompanionItem[]> {
  if (ids.length === 0) return []

  const rows = await db
    .select()
    .from(memories)
    .where(
      and(
        eq(memories.userId, userId),
        inArray(memories.id, ids),
        eq(memories.status, 'active'),
        eq(memories.permission, 'companion_allowed'),
        or(isNull(memories.expiresAt), gt(memories.expiresAt, now))
      )
    )
    .orderBy(desc(memories.lastConfirmedAt))

  return rows.map((row) => ({ id: row.id, content: row.content, type: mapMemory(row).type }))
}

export async function createMemoryLink(
  userId: string,
  input: CreateMemoryLinkInput
): Promise<MemoryLinkRecord | null> {
  const owned = await db
    .select({ id: memories.id })
    .from(memories)
    .where(and(eq(memories.userId, userId), inArray(memories.id, [input.fromMemoryId, input.toMemoryId])))

  if (owned.length !== 2) return null

  const [inserted] = await db
    .insert(memoryLinks)
    .values({
      userId,
      fromMemoryId: input.fromMemoryId,
      toMemoryId: input.toMemoryId,
      kind: input.kind,
    })
    .onConflictDoNothing()
    .returning()

  if (inserted) return mapLink(inserted)

  const [existing] = await db
    .select()
    .from(memoryLinks)
    .where(
      and(
        eq(memoryLinks.userId, userId),
        eq(memoryLinks.fromMemoryId, input.fromMemoryId),
        eq(memoryLinks.toMemoryId, input.toMemoryId),
        eq(memoryLinks.kind, input.kind)
      )
    )
    .limit(1)

  return existing ? mapLink(existing) : null
}

export async function deleteMemoryLink(userId: string, linkId: string): Promise<boolean> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(linkId)) return false
  const rows = await db
    .delete(memoryLinks)
    .where(and(eq(memoryLinks.id, linkId), eq(memoryLinks.userId, userId)))
    .returning({ id: memoryLinks.id })
  return rows.length > 0
}

export async function getMemoryExport(userId: string) {
  const [history, links] = await Promise.all([listMemoriesWithHistory(userId), listLinks(userId)])
  return buildMemoryExport({
    memories: history.map((entry) => entry.memory),
    corrections: history.flatMap((entry) => entry.corrections),
    links,
  })
}

export type { MemoryLinkKind }
