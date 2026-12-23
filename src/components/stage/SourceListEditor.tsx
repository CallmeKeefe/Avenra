'use client'

import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/Button'
import { Field } from '@/components/Field'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { STAGE_TONE } from '@/lib/stage-tones'
import { useTranslation } from '@/lib/i18n/use-translation'
import type { Source } from '@/types/session'

interface SourceListEditorProps {
  sources: Source[]
  onChange: (sources: Source[]) => void
}

const SOURCE_TONES = [STAGE_TONE.encounter, STAGE_TONE.investigate, STAGE_TONE.challenge]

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
        <div className="rounded-[16px] border border-dashed border-border-strong bg-surface-muted/50 px-5 py-7">
          <p className="max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
            {t('investigate.emptySources')}
          </p>
          <Button variant="dashed" size="sm" className="mt-4" onClick={addSource}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('investigate.addSource')}
          </Button>
        </div>
      ) : (
        <>
          {sources.map((source, index) => {
            const sourceId = source.id ?? `source-${index}`
            const sourceKey = source.id ?? sourceId
            const fieldId = (name: string) => `${sourceId}-${name}`
            const tone = SOURCE_TONES[index % SOURCE_TONES.length]

            return (
              <article
                key={sourceKey}
                className="relative overflow-hidden rounded-[16px] border border-border bg-surface shadow-paper"
                aria-label={t('investigate.sourceLabel', { n: index + 1 })}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: tone.color }}
                />
                <header className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-serif text-[13px] leading-none tabular-nums"
                      style={{ backgroundColor: tone.soft, color: tone.color }}
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="truncate font-serif text-[19px] leading-none text-foreground">
                      {t('investigate.sourceLabel', { n: index + 1 })}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSource(sourceKey)}
                    aria-label={`${t('investigate.removeSource')} ${index + 1}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </header>

                <div className="mt-4 grid gap-4 px-4 pb-4 sm:grid-cols-2 sm:px-5 sm:pb-5">
                  <Field label={t('investigate.titleField')} htmlFor={fieldId('title')}>
                    <Input
                      id={fieldId('title')}
                      value={source.title ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'title', event.target.value)}
                      placeholder={t('investigate.titlePlaceholder')}
                    />
                  </Field>
                  <Field label={t('investigate.url')} htmlFor={fieldId('url')}>
                    <Input
                      id={fieldId('url')}
                      type="text"
                      inputMode="url"
                      value={source.url ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'url', event.target.value)}
                      placeholder={t('investigate.urlPlaceholder')}
                    />
                  </Field>
                  <Field label={t('investigate.publisher')} htmlFor={fieldId('publisher')}>
                    <Input
                      id={fieldId('publisher')}
                      value={source.publisher ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'publisher', event.target.value)}
                      placeholder={t('investigate.publisherPlaceholder')}
                    />
                  </Field>
                  <Field label={t('investigate.date')} htmlFor={fieldId('date')}>
                    <Input
                      id={fieldId('date')}
                      value={source.date ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'date', event.target.value)}
                      placeholder={t('investigate.datePlaceholder')}
                    />
                  </Field>
                  <Field
                    className="sm:col-span-2"
                    label={t('investigate.excerpt')}
                    htmlFor={fieldId('excerpt')}
                  >
                    <Textarea
                      id={fieldId('excerpt')}
                      ruled
                      value={source.excerpt ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'excerpt', event.target.value)}
                      placeholder={t('investigate.excerptPlaceholder')}
                      rows={3}
                      className="font-serif italic"
                    />
                  </Field>
                  <Field label={t('investigate.relevance')} htmlFor={fieldId('relevance')}>
                    <Textarea
                      id={fieldId('relevance')}
                      value={source.relevance ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'relevance', event.target.value)}
                      placeholder={t('investigate.relevancePlaceholder')}
                      rows={3}
                    />
                  </Field>
                  <Field label={t('investigate.limitations')} htmlFor={fieldId('limitations')}>
                    <Textarea
                      id={fieldId('limitations')}
                      value={source.limitations ?? ''}
                      onChange={(event) => updateSource(sourceKey, 'limitations', event.target.value)}
                      placeholder={t('investigate.limitationsPlaceholder')}
                      rows={3}
                    />
                  </Field>
                </div>
              </article>
            )
          })}

          <Button variant="dashed" size="sm" onClick={addSource}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('investigate.addSource')}
          </Button>
        </>
      )}
    </div>
  )
}
