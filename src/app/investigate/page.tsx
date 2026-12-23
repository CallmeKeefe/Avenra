import type { Metadata } from 'next'
import InvestigateView from '@/components/views/InvestigateView'

export const metadata: Metadata = {
  title: 'Investigate',
}

export default function InvestigatePage() {
  return <InvestigateView />
}
