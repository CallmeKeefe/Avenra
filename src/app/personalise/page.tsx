import type { Metadata } from 'next'
import PersonaliseView from '@/components/views/PersonaliseView'

export const metadata: Metadata = {
  title: 'Teach Avenra how you think',
  description: 'Choose how Companion explains, challenges and supports your learning. Explicit settings only.',
}

export default function PersonalisePage() {
  return <PersonaliseView />
}
