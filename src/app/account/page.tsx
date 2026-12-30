'use client'

import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { UserRound } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function AccountPage() {
  const { t } = useTranslation()
  const { user, signInWithGoogle, signInWithGitHub, signOut } = useAuth()

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{t('account.title')}</h1>

      {user ? (
        <div className="rounded-lg border p-6 mb-6">
          <h2 className="text-lg font-medium mb-3">Welcome, {user.email}</h2>
          <Button variant="primary" onClick={() => signOut()}>Sign Out</Button>
        </div>
      ) : (
        <div className="rounded-lg border p-6 mb-6 space-y-3">
          <h2 className="text-lg font-medium mb-3">Sign In</h2>
          <Button variant="primary" onClick={() => signInWithGoogle()}>Sign in with Google</Button>
          <Button variant="secondary" onClick={() => signInWithGitHub()}>Sign in with GitHub</Button>
        </div>
      )}
    </section>
  )
}