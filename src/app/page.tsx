import type { Metadata } from 'next'
import OverviewView from '@/components/views/OverviewView'

export const metadata: Metadata = {
  title: { absolute: 'Avenra — Think independently. Learn deeply.' },
}

export default function HomePage() {
  return <OverviewView />
}
