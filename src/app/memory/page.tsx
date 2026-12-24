import type { Metadata } from 'next'
import MemoryPrototypeView from '@/components/prototypes/MemoryPrototypeView'

export const metadata: Metadata = {
  title: 'Memory — prototype',
  description: 'Preview the proposed learner-controlled memory architecture. No personal memories are stored.',
}

export default function MemoryPage() {
  return <MemoryPrototypeView />
}
