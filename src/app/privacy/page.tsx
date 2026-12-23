import type { Metadata } from 'next'
import LegalView from '@/components/views/LegalView'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Avenra handles information in this prototype: in-tab sessions, browser preferences, local capture and no trackers.',
}

export default function PrivacyPage() {
  return <LegalView doc="privacy" />
}
