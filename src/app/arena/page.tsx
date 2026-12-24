import type { Metadata } from 'next'
import ArenaView from '@/components/arena/ArenaView'

export const metadata: Metadata = {
  title: 'Opinion Arena',
  description: 'Form your own position on a real question — before seeing anyone else’s view.',
}

export default function ArenaPage() {
  return <ArenaView />
}
