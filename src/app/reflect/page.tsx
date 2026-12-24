import type { Metadata } from 'next'
import ReflectView from '@/components/views/ReflectView'

export const metadata: Metadata = {
  title: 'Reflect',
}

export default function ReflectPage() {
  return <ReflectView />
}
