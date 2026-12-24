import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth/AuthForm'
import { getSessionUser } from '@/lib/auth-session'

export const metadata: Metadata = {
  title: 'Create an account',
  description: 'Create an Avenra account to save learner-controlled memories privately.',
}

export const dynamic = 'force-dynamic'

export default async function SignUpPage() {
  const user = await getSessionUser()
  if (user) redirect('/account')
  return <AuthForm mode="sign-up" />
}
