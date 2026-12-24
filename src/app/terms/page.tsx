import type { Metadata } from 'next'
import LegalView from '@/components/views/LegalView'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The plain-language terms for using the Avenra learning prototype.',
}

export default function TermsPage() {
  return <LegalView doc="terms" />
}
