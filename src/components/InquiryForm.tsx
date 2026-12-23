'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { createSession } from '@/lib/db'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'
import type { LearningSession } from '@/types/session'

interface InquiryFormProps {
  detailed?: boolean
  className?: string
  afterCreate?: 'workspace' | 'investigate' | 'reflect'
  tone?: 'paper' | 'ink'
  /** When provided, the hosting view adopts the new session instead of navigating. */
  onCreated?: (session: LearningSession) => void
}

export function InquiryForm({
  detailed = false,
  className,
  afterCreate = 'workspace',
  tone = 'paper',
  onCreated,
}: InquiryFormProps) {
  const router = useRouter()
  const { t } = useTranslation()
  const ids = useId()
  const topicRef = useRef<HTMLTextAreaElement>(null)
  const [topic, setTopic] = useState('')
  const [claim, setClaim] = useState('')
  const [source, setSource] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const isInk = tone === 'ink'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submitting) return

    const trimmedTopic = topic.trim()
    const trimmedClaim = detailed ? claim.trim() : ''

    if (!trimmedTopic && !trimmedClaim) {
      setError(t('overview.inquiryError'))
      topicRef.current?.focus()
      return
    }

    setError(null)
    setSubmitting(true)
    try {
      const session = await createSession({
        topic: trimmedTopic || undefined,
        claim: trimmedClaim || undefined,
        source: detailed ? source.trim() || undefined : undefined,
      })
      if (onCreated) {
        onCreated(session)
        setSubmitting(false)
      } else {
        router.push(afterCreate === 'workspace' ? `/workspace/${session.id}` : `/${afterCreate}`)
      }
    } catch (caught) {
      console.error('[v0] Failed to create inquiry:', caught)
      setError(t('newInquiry.createError'))
      setSubmitting(false)
    }
  }

  const topicId = `${ids}-topic`
  const errorId = `${ids}-error`

  return (
    <form onSubmit={handleSubmit} noValidate className={cn('space-y-5', className)}>
      <div>
        <label
          htmlFor={topicId}
          className={cn(
            'mb-3 block text-balance font-serif text-[1.5rem] leading-[1.15] sm:text-[1.7rem]',
            isInk ? 'text-ink-foreground' : 'text-foreground'
          )}
        >
          {detailed ? t('newInquiry.topicLabel') : t('overview.inquiryLabel')}
        </label>
        <Textarea
          ref={topicRef}
          id={topicId}
          ruled
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value)
            if (error) setError(null)
          }}
          placeholder={t('overview.inquiryPlaceholder')}
          rows={detailed ? 4 : 3}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="border-border bg-surface text-foreground shadow-none"
        />
      </div>

      {detailed ? (
        <div className="grid gap-5">
          <div>
            <label
              htmlFor={`${ids}-claim`}
              className={cn(
                'mb-2 block text-[13px] font-semibold',
                isInk ? 'text-ink-foreground/90' : 'text-foreground'
              )}
            >
              {t('newInquiry.claimLabel')}
            </label>
            <Input
              id={`${ids}-claim`}
              value={claim}
              onChange={(event) => setClaim(event.target.value)}
              placeholder={t('newInquiry.claimPlaceholder')}
              className="bg-surface text-foreground"
            />
          </div>
          <div>
            <label
              htmlFor={`${ids}-source`}
              className={cn(
                'mb-2 block text-[13px] font-semibold',
                isInk ? 'text-ink-foreground/90' : 'text-foreground'
              )}
            >
              {t('newInquiry.sourceLabel')}
            </label>
            <Input
              id={`${ids}-source`}
              value={source}
              onChange={(event) => setSource(event.target.value)}
              placeholder={t('newInquiry.sourcePlaceholder')}
              className="bg-surface text-foreground"
            />
          </div>
        </div>
      ) : null}

      {error ? (
        <p
          id={errorId}
          role="alert"
          className={cn(
            'text-[13px] font-medium leading-relaxed',
            isInk
              ? 'text-[hsl(8_72%_78%)]'
              : 'text-[hsl(var(--evidence-contradicted-text))]'
          )}
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full shrink-0 whitespace-nowrap sm:w-auto"
        >
          {submitting ? t('newInquiry.submitting') : t('overview.inquiryAction')}
          {!submitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
        </Button>
        <p
          className={cn(
            'text-[12.5px] leading-relaxed',
            isInk ? 'text-ink-muted' : 'text-muted-foreground'
          )}
        >
          {detailed ? t('newInquiry.note') : t('overview.inquiryNote')}
        </p>
      </div>
    </form>
  )
}
