import type { Metadata } from 'next'
import NewInquiryView from '@/components/views/NewInquiryView'

export const metadata: Metadata = {
  title: 'New inquiry',
}

export default function NewInquiryPage() {
  return <NewInquiryView />
}
