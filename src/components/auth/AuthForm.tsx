'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { PageHeader } from '@/components/PageHeader'
import { authClient } from '@/lib/auth-client'
import { useFeatureText } from '@/lib/i18n/use-translation'

type AuthMode = 'sign-in' | 'sign-up'

interface AuthFormProps {
  mode: AuthMode
  redirectTo?: string
}

interface AuthErrorLike {
  message?: string
  code?: string
  status?: number
}

function mapAuthError(error: AuthErrorLike, mode: AuthMode, copy: ReturnType<typeof useFeatureText>['copy']['auth']): string {
  const code = (error.code ?? '').toUpperCase()
  const message = (error.message ?? '').toLowerCase()
  const status = error.status

  if (code.includes('USER_ALREADY_EXISTS') || message.includes('already exists') || status === 422) {
    return copy.errorExists
  }
  if (
    code.includes('PASSWORD_TOO_SHORT') ||
    code.includes('PASSWORD_TOO_LONG') ||
    message.includes('password')
  ) {
    return mode === 'sign-up' ? copy.errorPassword : copy.errorInvalid
  }
  if (status === 401 || status === 400 || code.includes('INVALID_EMAIL')) {
    return copy.errorInvalid
  }
  return copy.errorGeneric
}

export function AuthForm({ mode, redirectTo }: AuthFormProps) {
  const router = useRouter()
  const { copy } = useFeatureText()
  const text = copy.auth
  const isSignUp = mode === 'sign-up'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [errorField, setErrorField] = useState<'email' | 'password' | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return
    setError(null)
    setErrorField(null)
    setLoading(true)

    const result = isSignUp
      ? await authClient.signUp.email({ email, password, name: name.trim() })
      : await authClient.signIn.email({ email, password })

    setLoading(false)

    if (result.error) {
      setError(mapAuthError(result.error, mode, text))
      setErrorField(result.error.status === 401 ? 'password' : 'email')
      return
    }

    router.push(redirectTo ?? (isSignUp ? '/memory' : '/account'))
    router.refresh()
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-14 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-20 lg:pt-12">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <PageHeader
              eyebrow={text.signInEyebrow}
              title={isSignUp ? text.signUpTitle : text.signInTitle}
              description={isSignUp ? text.signUpLead : text.signInLead}
            />
            <div className="mt-8 flex items-start gap-3 rounded-[16px] border border-border bg-surface-muted/60 px-4 py-3.5 text-[13px] leading-relaxed text-muted-foreground">
              <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
              <p className="text-pretty">{text.excludedConversationsNote}</p>
            </div>
          </div>

          <section
            aria-label={isSignUp ? text.signUpTitle : text.signInTitle}
            className="rounded-[22px] border border-border bg-surface p-6 shadow-paper sm:p-7"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
              {isSignUp ? (
                <div className="flex flex-col gap-2">
                  <label htmlFor="auth-name" className="text-[13px] font-medium text-foreground">
                    {text.nameLabel}
                  </label>
                  <Input
                    id="auth-name"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    autoComplete="name"
                    maxLength={80}
                  />
                </div>
              ) : null}

              <div className="flex flex-col gap-2">
                <label htmlFor="auth-email" className="text-[13px] font-medium text-foreground">
                  {text.emailLabel}
                </label>
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  autoComplete="email"
                  aria-invalid={errorField === 'email' || undefined}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="auth-password" className="text-[13px] font-medium text-foreground">
                  {text.passwordLabel}
                </label>
                <Input
                  id="auth-password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={8}
                  maxLength={128}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  aria-describedby={isSignUp ? 'auth-password-hint' : undefined}
                  aria-invalid={errorField === 'password' || undefined}
                />
                {isSignUp ? (
                  <p id="auth-password-hint" className="text-[12px] text-muted-foreground">
                    {text.passwordHint}
                  </p>
                ) : null}
              </div>

              {error ? (
                <p
                  role="alert"
                  className="rounded-[12px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3.5 py-3 text-[13px] leading-relaxed text-[hsl(var(--evidence-contradicted-text))]"
                >
                  {error}
                </p>
              ) : null}

              <Button type="submit" size="md" disabled={loading} className="w-full">
                {loading ? text.submitting : isSignUp ? text.submitSignUp : text.submitSignIn}
                {!loading ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
              </Button>
            </form>

            <p className="mt-6 border-t border-border pt-5 text-center text-[13px] text-muted-foreground">
              {isSignUp ? text.haveAccount : text.noAccount}{' '}
              <Link
                href={isSignUp ? '/sign-in' : '/sign-up'}
                className="font-medium text-accent-strong underline-offset-4 hover:underline"
              >
                {isSignUp ? text.goSignIn : text.goSignUp}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </AppShell>
  )
}
