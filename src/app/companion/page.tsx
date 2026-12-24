import type { Metadata } from 'next'
import CompanionView from '@/components/views/CompanionView'
import { getSessionUser } from '@/lib/auth-session'
import { listCompanionReadyMemories } from '@/lib/memory-repo'

export const metadata: Metadata = {
  title: 'Companion',
  description:
    'Avenra Companion is designed to question, explain and coach without thinking for you. Approve memories to give it context.',
}

export const dynamic = 'force-dynamic'

export default async function CompanionPage() {
  const user = await getSessionUser()
  let memories: Awaited<ReturnType<typeof listCompanionReadyMemories>> = []
  if (user) {
    try {
      memories = await listCompanionReadyMemories(user.id)
    } catch (error) {
      console.error('[companion] could not load approved memories', error instanceof Error ? error.message : 'unknown error')
    }
  }

  return <CompanionView signedIn={Boolean(user)} memoryOptions={memories} />
}
