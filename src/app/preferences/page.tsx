import type { Metadata } from 'next'
import PreferencesView from '@/components/views/PreferencesView'

export const metadata: Metadata = {
  title: 'Preferences',
}

export default function PreferencesPage() {
  return <PreferencesView />
}
