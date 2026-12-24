import type { Metadata } from 'next'
import ThinkView from '@/components/views/ThinkView'

export const metadata: Metadata = {
  title: 'Think',
}

export default function ThinkPage() {
  return <ThinkView />
}
