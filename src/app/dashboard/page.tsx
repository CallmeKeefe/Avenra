import type { Metadata } from 'next'
import DashboardView from '@/components/views/DashboardView'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Your inquiries, open questions, investigations and thinking development — from real session data.',
}

export default function DashboardPage() {
  return <DashboardView />
}
