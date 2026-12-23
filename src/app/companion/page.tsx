import type { Metadata } from 'next'
import CompanionView from '@/components/views/CompanionView'

export const metadata: Metadata = {
  title: 'Companion',
  description:
    'Avenra Companion is designed to question, explain and coach without thinking for you. This build shows the interface and agent states without a connected model.',
}

export default function CompanionPage() {
  return <CompanionView />
}
