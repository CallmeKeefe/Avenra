import type { Metadata } from 'next'
import { AccountView } from '@/components/account/AccountView'
import { AuthForm } from '@/components/auth/AuthForm'
import { getSessionUser } from '@/lib/auth-session'

export const metadata: Metadata = {
  title: 'Account',
  description: 'Sign in to your Avenra account to manage learner-controlled memory and Companion settings.',
}

export const dynamic = 'force-dynamic'

export default async function AccountPage() {
  const user = await getSessionUser()
  if (!user) return <AuthForm mode="sign-in" redirectTo="/account" />
  return <AccountView user={user} />
}
