'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Textarea } from '@/components/Textarea'
import { Compass, Search, ExternalLink } from 'lucide-react'

interface InvestigableQuestion {
  question: string
  sources: Source[]
}

interface Source {
  url: string
  title: string
  excerpt?: string
}

export default function InvestigatePage() {
  const { t } = useTranslation()
  const [topic, setTopic] = useState('')
  const [questions, setQuestions] = useState<InvestigableQuestion[]>([])

  const generateQuestions = () => {
    // Placeholder for actual AI-powered question generation
    setQuestions([
      {
        question: 'What evidence supports this claim?',
        sources: []
      },
      {
        question: 'What evidence contradicts this claim?',
        sources: []
      },
      {
        question: 'What assumptions are embedded in this claim?',
        sources: []
      }
    ])
  }

  const addSource = (questionIndex: number) => {
    const newSource: Source = {
      url: '',
      title: ''
    }
    setQuestions(prev => {
      const updated = [...prev]
      if (updated[questionIndex]) {
        updated[questionIndex].sources = [...updated[questionIndex].sources, newSource]
      }
      return updated
    })
  }

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Compass className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">{t('investigate.title')}</h1>
      </div>

      <p className="text-muted-foreground mb-6">{t('investigate.description')}</p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Research Topic</label>
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What would you like to investigate?"
          />
        </div>

        <Button
          variant="primary"
          onClick={generateQuestions}
          disabled={!topic || questions.length > 0}
        >
          <Search className="h-4 w-4 mr-2" />
          {t('buttons.add')}
        </Button>

        {questions.length > 0 && (
          <div className="space-y-4">
            {questions.map((item, i) => (
              <div key={i} className="p-4 rounded-lg border">
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <span className="h-6 w-6 flex items-center justify-center rounded-full bg-primary/10 text-primary text-sm">
                    {i + 1}
                  </span>
                  {item.question}
                </h3>

                {item.sources.length === 0 ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => addSource(i)}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {t('investigate.addSource')}
                  </Button>
                ) : (
                  <div className="space-y-3 mt-4">
                    {item.sources.map((source, j) => (
                      <div key={j} className="p-3 rounded border">
                        <Input
                          placeholder="Source URL"
                          className="mb-2"
                        />
                        <Input
                          placeholder="Source Title"
                          className="mb-2"
                        />
                      </div>
                    ))}
                    <Button variant="secondary" size="sm" onClick={() => addSource(i)}>
                      {t('investigate.addSourceButton')}
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}