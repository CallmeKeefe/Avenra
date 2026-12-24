import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/AuthForm'
import { getSessionUser } from '@/lib/auth-session'

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to your Avenra account to use learner-controlled memory and Companion.',
}

export const dynamic = 'force-dynamic'

export default async function SignInPage() {
  const user = await getSessionUser()
  if (user) redirect('/account')
  return <AuthForm mode="sign-in" />
}
