'use client'

import type { ReactNode } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { Source } from '@/types/session'

interface SourceListEditorProps {
  sources: Source[]
  onChange: (sources: Source[]) => void
}

export function SourceListEditor({ sources, onChange }: SourceListEditorProps) {
  const { t } = useTranslation()

  const addSource = () => {
    const newSource: Source = {
      id: crypto.randomUUID(),
      isManual: true,
      url: '',
      title: '',
      publisher: '',
      date: '',
      excerpt: '',
      relevance: '',
      limitations: '',
    }
    onChange([...sources, newSource])
  }

  const updateSource = (id: string, field: keyof Source, value: string) => {
    onChange(sources.map((source) => (source.id === id ? { ...source, [field]: value } : source)))
  }

  const removeSource = (id: string) => {
    onChange(sources.filter((source) => source.id !== id))
  }

  return (
    <div className="space-y-4">
      {sources.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-strong bg-surface-muted px-5 py-8 text-center">
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
            {t('investigate.emptySources')}
          </p>
          <Button variant="primary" size="sm" className="mt-4" onClick={addSource}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('investigate.addSource')}
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {sources.map((source, index) => {
            const sourceId = source.id ?? `source-${index}`
            const sourceKey = source.id ?? sourceId
            const fieldId = (name: string) => `${sourceId}-${name}`

            return (
              <article
                key={sourceKey}
                className="rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-5"
                aria-label={t('investigate.sourceLabel', { n: index + 1 })}
              >
                <header className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-lg text-foreground">
                    {t('investigate.sourceLabel', { n: index + 1 })}
                  </h3>
                  <button
                    type="button"
                    onClick={() => removeSource(sourceKey)}
                    aria-label={`${t('investigate.removeSource')} ${index + 1}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </header>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field id={fieldId('title')} label={t('investigate.titleField')}>
                    <Input
                      id={fieldId('title')}
                      value={source.title ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'title', event.target.value)}
                      placeholder={t('investigate.titlePlaceholder')}
                    />
                  </Field>
                  <Field id={fieldId('url')} label={t('investigate.url')}>
                    <Input
                      id={fieldId('url')}
                      type="text"
                      inputMode="url"
                      value={source.url ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'url', event.target.value)}
                      placeholder={t('investigate.urlPlaceholder')}
                    />
                  </Field>
                  <Field id={fieldId('publisher')} label={t('investigate.publisher')}>
                    <Input
                      id={fieldId('publisher')}
                      value={source.publisher ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'publisher', event.target.value)}
                      placeholder={t('investigate.publisherPlaceholder')}
                    />
                  </Field>
                  <Field id={fieldId('date')} label={t('investigate.date')}>
                    <Input
                      id={fieldId('date')}
                      value={source.date ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'date', event.target.value)}
                      placeholder={t('investigate.datePlaceholder')}
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id={fieldId('excerpt')} label={t('investigate.excerpt')}>
                      <Textarea
                        id={fieldId('excerpt')}
                        value={source.excerpt ?? ''}
                        onChange={(event) => updateSource(sourceKey, 'excerpt', event.target.value)}
                        placeholder={t('investigate.excerptPlaceholder')}
                        rows={3}
                        className="min-h-[88px]"
                      />
                    </Field>
                  </div>
                  <Field id={fieldId('relevance')} label={t('investigate.relevance')}>
                    <Textarea
                      id={fieldId('relevance')}
                      value={source.relevance ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'relevance', event.target.value)}
                      placeholder={t('investigate.relevancePlaceholder')}
                      rows={2}
                      className="min-h-[80px]"
                    />
                  </Field>
                  <Field id={fieldId('limitations')} label={t('investigate.limitations')}>
                    <Textarea
                      id={fieldId('limitations')}
                      value={source.limitations ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'limitations', event.target.value)}
                      placeholder={t('investigate.limitationsPlaceholder')}
                      rows={2}
                      className="min-h-[80px]"
                    />
                  </Field>
                </div>
              </article>
            )
          })}

          <Button variant="secondary" size="sm" onClick={addSource}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('investigate.addSource')}
          </Button>
        </div>
      )}
    </div>
  )
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}
