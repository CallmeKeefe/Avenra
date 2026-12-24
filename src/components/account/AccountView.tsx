'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowUpRight, Database, LogOut, MessagesSquare, ShieldCheck, UserRound } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { authClient } from '@/lib/auth-client'
import type { SessionUser } from '@/lib/auth-session'
import { useFeatureText } from '@/lib/i18n/use-translation'

function formatDate(value: string, language: string): string {
  try {
    return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(value))
  } catch {
    return value.slice(0, 10)
  }
}

export function AccountView({ user }: { user: SessionUser }) {
  const router = useRouter()
  const { copy, language } = useFeatureText()
  const text = copy.auth
  const [signingOut, setSigningOut] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignOut = async () => {
    if (signingOut) return
    setSigningOut(true)
    setError(null)
    const result = await authClient.signOut()
    if (result.error) {
      setSigningOut(false)
      setError(text.errorGeneric)
      return
    }
    router.push('/')
    router.refresh()
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-14 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-20 lg:pt-12">
        <PageHeader eyebrow={text.signedInAs} title={text.accountTitle} description={text.accountLead}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="teal" size="sm" icon={<ShieldCheck className="h-3 w-3" />}>
              {text.signedInAs}
            </Badge>
          </div>
        </PageHeader>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <section
            aria-labelledby="account-identity-heading"
            className="rounded-[20px] border border-border bg-surface p-6 shadow-paper"
          >
            <div className="flex items-start gap-4">
              <span
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong"
                aria-hidden="true"
              >
                <UserRound className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 id="account-identity-heading" className="font-serif text-[1.5rem] leading-tight text-foreground">
                  {user.name}
                </h2>
                <p className="mt-1 break-all text-[14px] text-muted-foreground">{user.email}</p>
                {user.createdAt ? (
                  <p className="mt-2 text-[12.5px] text-muted-foreground">
                    {text.memberSince.replace('{date}', formatDate(user.createdAt, language))}
                  </p>
                ) : null}
              </div>
            </div>

            {error ? (
              <p role="alert" className="mt-5 text-[13px] text-[hsl(var(--evidence-contradicted-text))]">
                {error}
              </p>
            ) : null}

            <div className="mt-6 border-t border-border pt-5">
              <Button variant="secondary" size="sm" onClick={handleSignOut} disabled={signingOut}>
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                {signingOut ? text.signingOut : text.signOut}
              </Button>
            </div>
          </section>

          <section aria-labelledby="account-next-heading" className="space-y-4">
            <h2 id="account-next-heading" className="font-serif text-[1.35rem] leading-tight text-foreground">
              {copy.memory.title}
            </h2>
            <Notice tone="privacy">{text.excludedConversationsNote}</Notice>
            <div className="flex flex-col gap-2.5">
              <Link href="/memory" className={buttonStyles({ variant: 'primary', size: 'md', className: 'justify-between' })}>
                <span className="inline-flex items-center gap-2">
                  <Database className="h-4 w-4" aria-hidden="true" />
                  {text.openMemory}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-75" aria-hidden="true" />
              </Link>
              <Link href="/companion" className={buttonStyles({ variant: 'secondary', size: 'md', className: 'justify-between' })}>
                <span className="inline-flex items-center gap-2">
                  <MessagesSquare className="h-4 w-4" aria-hidden="true" />
                  {text.openCompanion}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  )
}
