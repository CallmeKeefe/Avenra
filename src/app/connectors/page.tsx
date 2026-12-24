import type { Metadata } from 'next'
import ConnectorsPrototypeView from '@/components/prototypes/ConnectorsPrototypeView'

export const metadata: Metadata = {
  title: 'Connector hub prototype',
  description: 'A capability-based view of what future integrations could and could not do. Nothing is connected.',
}

export default function ConnectorsPage() {
  return <ConnectorsPrototypeView />
}
