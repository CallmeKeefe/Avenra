'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FlaskConical, LockKeyhole } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { buttonStyles } from '@/components/Button'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { useFeatureText } from '@/lib/i18n/use-translation'

type ScreenId =
  | 'welcome'
  | 'guest'
  | 'signIn'
  | 'createAccount'
  | 'verifyEmail'
  | 'recoverPassword'
  | 'recoverAccount'
  | 'authError'
  | 'accountSettings'
  | 'dataExport'
  | 'deleteAccount'

const SCREEN_ORDER: ScreenId[] = [
  'welcome',
  'guest',
  'signIn',
  'createAccount',
  'verifyEmail',
  'recoverPassword',
  'recoverAccount',
  'authError',
  'accountSettings',
  'dataExport',
  'deleteAccount',
]

const SCREEN_FIELDS: Record<ScreenId, Array<'email' | 'password' | 'code' | 'name'>> = {
  welcome: [],
  guest: [],
  signIn: ['email', 'password'],
  createAccount: ['email', 'password'],
  verifyEmail: ['code'],
  recoverPassword: ['email'],
  recoverAccount: ['email'],
  authError: [],
  accountSettings: ['name', 'email', 'password'],
  dataExport: [],
  deleteAccount: [],
}

export default function AccountPrototypeView() {
  const { copy: text } = useFeatureText()
  const copy = text.accountPrototype
  const [screen, setScreen] = useState<ScreenId>('welcome')
  const current = copy.screens[screen]

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="sand" size="sm">
              {text.common.prototypeBadge}
            </Badge>
          </div>
        </PageHeader>

        <Notice tone="warning" className="mt-6 max-w-3xl" icon={<FlaskConical className="h-4 w-4" />}>
          {copy.notice}
        </Notice>

        <div className="mt-9 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <nav aria-label={copy.screenLabel}>
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {copy.screenLabel}
            </h2>
            <ul className="mt-3 space-y-1">
              {SCREEN_ORDER.map((id) => {
                const active = screen === id
                return (
                  <li key={id}>
                    <button
                      type="button"
                      aria-current={active ? 'true' : undefined}
                      onClick={() => setScreen(id)}
                      className={
                        active
                          ? 'w-full rounded-[10px] border border-accent bg-violet-tint px-3 py-2 text-left text-[13px] font-medium text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                          : 'w-full rounded-[10px] border border-transparent px-3 py-2 text-left text-[13px] text-foreground/80 hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
                      }
                    >
                      {copy.screens[id].label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="min-w-0">
            <section aria-labelledby="account-screen-heading" className="rounded-[22px] border border-border bg-surface p-5 shadow-paper sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" size="sm">
                  {copy.screens[screen].label}
                </Badge>
                <Badge variant="neutral" size="sm">
                  {text.common.notImplemented}
                </Badge>
              </div>
              <h2 id="account-screen-heading" className="mt-3 font-serif text-[1.8rem] leading-tight text-foreground">
                {current.label}
              </h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">{current.body}</p>

              {SCREEN_FIELDS[screen].length > 0 ? (
                <div className="mt-6 grid max-w-md gap-4" aria-disabled="true">
                  {SCREEN_FIELDS[screen].map((field) => (
                    <Field key={field} label={copy.previewFields[field]} htmlFor={`proto-${screen}-${field}`}>
                      <Input
                        id={`proto-${screen}-${field}`}
                        type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                        disabled
                        readOnly
                        value=""
                        placeholder="—"
                        aria-describedby="account-preview-note"
                      />
                    </Field>
                  ))}
                </div>
              ) : null}

              {screen === 'deleteAccount' || screen === 'dataExport' ? (
                <p className="mt-5 max-w-md rounded-[12px] border border-[hsl(var(--evidence-insufficient-border))] bg-[hsl(var(--evidence-insufficient-bg))] p-3.5 text-[13px] leading-relaxed text-[hsl(var(--evidence-insufficient-text))]">
                  {current.body}
                </p>
              ) : null}

              {screen !== 'welcome' && screen !== 'guest' ? (
                <button
                  type="button"
                  disabled
                  className={buttonStyles({ variant: 'secondary', size: 'md', className: 'mt-6' })}
                >
                  <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                  {copy.previewPrimary}
                </button>
              ) : null}
              <p id="account-preview-note" className="mt-3 text-[12px] text-muted-foreground">
                {copy.previewOnly}
              </p>
            </section>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/" className={buttonStyles({ variant: 'primary', size: 'md' })}>
                {copy.guestCta}
              </Link>
              <Link href="/preferences" className={buttonStyles({ variant: 'secondary', size: 'md' })}>
                {copy.backToApp}
              </Link>
            </div>

            <section aria-labelledby="account-principles-heading" className="mt-9">
              <h2 id="account-principles-heading" className="font-serif text-[1.5rem] leading-tight text-foreground">
                {copy.principlesTitle}
              </h2>
              <ul className="mt-3 space-y-2">
                {copy.principles.map((principle) => (
                  <li key={principle} className="flex gap-2.5 text-[13.5px] leading-relaxed text-foreground/85">
                    <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
