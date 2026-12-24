import type { Metadata } from 'next'
import LiveView from '@/components/views/LiveView'

export const metadata: Metadata = {
  title: 'Live',
  description:
    'Avenra Live combines voice, camera and screen capture with clear permission controls. Capture stays on your device and AI understanding is not connected in this build.',
}

export default function LivePage() {
  return <LiveView />
}
