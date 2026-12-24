import type { Metadata } from 'next'
import AccountPrototypeView from '@/components/prototypes/AccountPrototypeView'

export const metadata: Metadata = {
  title: 'Account — prototype',
  description: 'Avenra account experience preview. Account creation and cloud sync are not enabled in V1.',
}

export default function AccountPage() {
  return <AccountPrototypeView />
}
