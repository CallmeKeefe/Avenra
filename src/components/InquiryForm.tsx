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

interface InquiryFormProps {
  detailed?: boolean
  className?: string
  afterCreate?: 'workspace' | 'investigate' | 'reflect'
}

export function InquiryForm({ detailed = false, className, afterCreate = 'workspace' }: InquiryFormProps) {
  const router = useRouter()
  const { t } = useTranslation()
  const ids = useId()
  const topicRef = useRef<HTMLTextAreaElement>(null)
  const [topic, setTopic] = useState('')
  const [claim, setClaim] = useState('')
  const [source, setSource] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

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
      router.push(afterCreate === 'workspace' ? `/workspace/${session.id}` : `/${afterCreate}`)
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
        <label htmlFor={topicId} className="mb-2 block font-serif text-xl leading-snug text-foreground sm:text-2xl">
          {detailed ? t('newInquiry.topicLabel') : t('overview.inquiryLabel')}
        </label>
        <Textarea
          ref={topicRef}
          id={topicId}
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value)
            if (error) setError(null)
          }}
          placeholder={t('overview.inquiryPlaceholder')}
          rows={detailed ? 4 : 3}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={!detailed ? 'min-h-[104px] bg-surface-muted text-base' : 'text-base'}
        />
      </div>

      {detailed ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${ids}-claim`} className="mb-1.5 block text-sm font-medium text-foreground">
              {t('newInquiry.claimLabel')}
            </label>
            <Input
              id={`${ids}-claim`}
              value={claim}
              onChange={(event) => setClaim(event.target.value)}
              placeholder={t('newInquiry.claimPlaceholder')}
            />
          </div>
          <div>
            <label htmlFor={`${ids}-source`} className="mb-1.5 block text-sm font-medium text-foreground">
              {t('newInquiry.sourceLabel')}
            </label>
            <Input
              id={`${ids}-source`}
              value={source}
              onChange={(event) => setSource(event.target.value)}
              placeholder={t('newInquiry.sourcePlaceholder')}
            />
          </div>
        </div>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-sm font-medium text-[hsl(var(--evidence-contradicted-text))]">
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="w-full shrink-0 whitespace-nowrap sm:w-auto"
        >
          {submitting ? t('newInquiry.submitting') : t('overview.inquiryAction')}
          {!submitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
        </Button>
        <p className="max-w-[22rem] text-xs leading-relaxed text-muted-foreground">
          {detailed ? t('newInquiry.note') : t('overview.inquiryNote')}
        </p>
      </div>
    </form>
  )
}
