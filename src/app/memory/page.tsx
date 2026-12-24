import type { Metadata } from 'next'
import MemoryView, { type MemoryEntry } from '@/components/memory/MemoryView'
import { getSessionUser } from '@/lib/auth-session'
import type { MemoryLinkRecord } from '@/lib/memory'
import { listLinks, listMemoriesWithHistory } from '@/lib/memory-repo'

export const metadata: Metadata = {
  title: 'Memory',
  description:
    'Save notes you choose to remember, control what Companion may use, correct wording with a visible history, and export or delete everything.',
}

export const dynamic = 'force-dynamic'

export default async function MemoryPage() {
  const user = await getSessionUser()
  if (!user) return <MemoryView authenticated={false} />

  let memories: MemoryEntry[] = []
  let links: MemoryLinkRecord[] = []
  try {
    ;[memories, links] = await Promise.all([listMemoriesWithHistory(user.id), listLinks(user.id)])
  } catch (error) {
    console.error('[memory] page load failed', error instanceof Error ? error.message : 'unknown error')
  }

  return (
    <MemoryView
      authenticated
      userEmail={user.email}
      initialMemories={memories}
      initialLinks={links}
    />
  )
}
