'use client'

import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/Button'
import { Textarea } from '@/components/Textarea'
import { MEMORY_CONTENT_MAX, MEMORY_TYPES, type CreateMemoryInput, type MemoryType } from '@/lib/memory'
import { useFeatureText } from '@/lib/i18n/use-translation'

interface MemoryComposerProps {
  pending: boolean
  error: string | null
  onCreate: (input: CreateMemoryInput) => Promise<boolean>
}

const DEFAULT_TYPE: MemoryType = 'preference'

export function MemoryComposer({ pending, error, onCreate }: MemoryComposerProps) {
  const { copy } = useFeatureText()
  const text = copy.memory

  const [content, setContent] = useState('')
  const [type, setType] = useState<MemoryType>(DEFAULT_TYPE)
  const [allow, setAllow] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  const trimmed = content.trim()
  const invalid = trimmed.length > 0 && trimmed.length < 3

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (pending) return
    if (trimmed.length < 3) {
      setLocalError(text.errorInvalidContent)
      return
    }
    setLocalError(null)
    const created = await onCreate({
      content: trimmed,
      type,
      source: 'learner_statement',
      sourceReference: null,
      permission: allow ? 'companion_allowed' : 'companion_blocked',
    })
    if (created) {
      setContent('')
      setType(DEFAULT_TYPE)
      setAllow(false)
    }
  }

  return (
    <section
      aria-labelledby="memory-add-heading"
      className="rounded-[22px] border border-border bg-surface p-5 shadow-paper sm:p-6"
    >
      <h2 id="memory-add-heading" className="font-serif text-[1.5rem] leading-tight text-foreground">
        {text.addTitle}
      </h2>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="memory-content" className="text-[13px] font-medium text-foreground">
            {text.contentLabel}
          </label>
          <Textarea
            id="memory-content"
            name="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder={text.contentPlaceholder}
            maxLength={MEMORY_CONTENT_MAX}
            rows={3}
            required
            aria-describedby="memory-content-counter"
            aria-invalid={invalid || undefined}
          />
          <div className="flex items-center justify-between gap-3">
            <p id="memory-content-counter" className="text-[12px] text-muted-foreground">
              {text.contentCounter
                .replace('{count}', String(content.length))
                .replace('{max}', String(MEMORY_CONTENT_MAX))}
            </p>
            {invalid ? <p className="text-[12px] text-[hsl(var(--evidence-contradicted-text))]">{text.errorInvalidContent}</p> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] sm:items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="memory-type" className="text-[13px] font-medium text-foreground">
              {text.typeLabel}
            </label>
            <select
              id="memory-type"
              name="type"
              value={type}
              onChange={(event) => setType(event.target.value as MemoryType)}
              className="h-11 w-full rounded-[10px] border border-border bg-surface px-3 text-[14px] text-foreground shadow-[0_1px_0_0_hsl(var(--border)/0.55)] transition-colors hover:border-border-strong focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {MEMORY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {text.types[option]}
                </option>
              ))}
            </select>
          </div>

          <label htmlFor="memory-allow" className="flex cursor-pointer items-start gap-3 rounded-[14px] border border-border bg-surface-muted/50 px-3.5 py-3">
            <input
              id="memory-allow"
              name="allow"
              type="checkbox"
              checked={allow}
              onChange={(event) => setAllow(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--accent))]"
            />
            <span className="min-w-0">
              <span className="block text-[13px] font-medium text-foreground">{text.allowLabel}</span>
              <span className="mt-0.5 block text-[12px] leading-relaxed text-muted-foreground">{text.allowHint}</span>
            </span>
          </label>
        </div>

        {error || localError ? (
          <p role="alert" className="text-[13px] text-[hsl(var(--evidence-contradicted-text))]">
            {error ?? localError}
          </p>
        ) : null}

        <div>
          <Button type="submit" size="md" disabled={pending || trimmed.length < 3}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {pending ? text.saving : text.save}
          </Button>
        </div>
      </form>
    </section>
  )
}
