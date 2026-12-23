'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { type LearningSession, type Source } from '@/types/session'

interface InvestigateStageProps {
  session: LearningSession
  onUpdate: (updates: Partial<LearningSession['investigate']>) => void
  onComplete: () => void
}

export default function InvestigateStage({ session, onUpdate, onComplete }: InvestigateStageProps) {
  const { t } = useTranslation()
  const [questions, setQuestions] = useState(session.investigate.investigableQuestions?.join('\n') || '')
  const [sources, setSources] = useState<Source[]>([...session.investigate.sources])

  const isValid = sources.some((source) => Boolean(source.title?.trim() || source.url?.trim()))

  const addSource = () => {
    const newSource: Source = {
      id: crypto.randomUUID(),
      url: '',
      title: '',
      publisher: '',
      date: '',
      excerpt: '',
      relevance: '',
      limitations: '',
      isManual: true,
    }
    const updatedSources = [...sources, newSource]
    setSources(updatedSources)
    onUpdate({ sources: updatedSources })
  }

  const updateSource = (id: string, field: keyof Source, value: string) => {
    const updatedSources = sources.map(s =>
      s.id === id ? { ...s, [field]: value } : s
    )
    setSources(updatedSources)
    onUpdate({ sources: updatedSources })
  }

  const removeSource = (id: string) => {
    const updatedSources = sources.filter(s => s.id !== id)
    setSources(updatedSources)
    onUpdate({ sources: updatedSources })
  }

  const handleContinue = () => {
    if (!isValid) return
    onComplete()
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">{t('investigate.title')}</h2>
        <p className="text-secondary mb-4">{t('investigate.description')}</p>
      </div>

      <div className="space-y-4">
        {/* Investigable Questions */}
        <div>
          <label htmlFor="questions" className="block text-sm font-medium mb-1.5">
            {t('investigate.questions')}
          </label>
          <textarea
            id="questions"
            value={questions}
            onChange={(e) => {
              setQuestions(e.target.value)
              onUpdate({ investigableQuestions: e.target.value.split('\n').filter(q => q.trim()) })
            }}
            placeholder="What questions would help investigate this topic?"
            className="w-full rounded-md bg-subtle border border-border px-3 py-2 text-foreground placeholder:text-secondary focus:outline-none focus:ring-2 focus:ring-ring"
            rows={3}
          />
        </div>

        {/* Sources */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-medium">{t('investigate.sources')}</h3>
            <button
              onClick={addSource}
              className="rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-accent-foreground hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors"
            >
              {t('investigate.addSourceButton')}
            </button>
          </div>

          {sources.length === 0 ? (
            <div className="rounded-lg bg-surface p-4 text-center">
              <p className="text-secondary mb-3">{t('feedback.empty')}</p>
              <button
                onClick={addSource}
                className="rounded-md bg-subtle border border-border px-3 py-1.5 text-sm text-foreground hover:bg-border transition-colors"
              >
                {t('investigate.addSource')}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {sources.map((source) => (
                <div key={source.id} className="rounded-md bg-subtle border border-border p-3 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-secondary">Source {sources.indexOf(source) + 1}</span>
                    <button
                      onClick={() => removeSource(source.id!)}
                      className="text-red-400 hover:text-red-300"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="grid gap-2 md:grid-cols-2">
                    <div>
                      <label className="block text-xs text-secondary mb-0.5">URL</label>
                      <input
                        type="text"
                        value={source.url || ''}
                        onChange={(e) => updateSource(source.id!, 'url', e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-md bg-background border border-border px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-secondary mb-0.5">Title</label>
                      <input
                        type="text"
                        value={source.title || ''}
                        onChange={(e) => updateSource(source.id!, 'title', e.target.value)}
                        placeholder="Source title"
                        className="w-full rounded-md bg-background border border-border px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs text-secondary mb-0.5">Excerpt</label>
                      <textarea
                        value={source.excerpt || ''}
                        onChange={(e) => updateSource(source.id!, 'excerpt', e.target.value)}
                        placeholder="Key excerpt from this source..."
                        className="w-full rounded-md bg-background border border-border px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        rows={2}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs text-secondary mb-0.5">{t('investigate.relevance')}</label>
                      <textarea
                        value={source.relevance || ''}
                        onChange={(e) => updateSource(source.id!, 'relevance', e.target.value)}
                        placeholder="Why is this relevant?"
                        className="w-full rounded-md bg-background border border-border px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={handleContinue}
          disabled={!isValid}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {t('buttons.continue')}
        </button>
      </div>
    </section>
  )
}