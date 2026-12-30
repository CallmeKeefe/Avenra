'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Sparkles, CheckCircle, AlertCircle, HelpCircle, User } from 'lucide-react'

interface Argument {
  id: string
  position: string
  rationale: string
  confidence: number
  stance: 'support' | 'challenge'
}

const sampleArguments: Argument[] = [
  {
    id: '1',
    position: 'Social media improves learning by connecting students with expert mentors.',
    rationale: 'Platforms like LinkedIn and Twitter allow students to follow professionals in their fields and get real-time insights.',
    confidence: 75,
    stance: 'support'
  },
  {
    id: '2',
    position: 'Social media distracts students and reduces deep focus time.',
    rationale: 'The infinite scroll and notification systems are designed to capture attention, making sustained study difficult.',
    confidence: 80,
    stance: 'challenge'
  }
]

export default function ArenaPage() {
  const { t } = useTranslation()
  const [argList, setArgList] = useState<Argument[]>(sampleArguments)

  return (
    <section className="p-4 md:p-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">{t('arena.title')}</h1>
      </div>

      <p className="text-muted-foreground mb-6">{t('arena.description')}</p>

      <div className="space-y-4 mb-6">
        {argList.map((arg) => (
          <Card key={arg.id} className="p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                {arg.stance === 'support' ? 'S' : 'C'}
              </span>
              <div className="flex-1">
                <h3 className="font-medium mb-1">{arg.position}</h3>
                <p className="text-sm text-muted-foreground mb-2">{arg.rationale}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Confidence: {arg.confidence}%</span>
                  <span className="capitalize">
                    {arg.stance === 'support' ? t('arena.supporting') : t('arena.challenging')}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                {arg.stance === 'support' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="primary">
          <Sparkles className="h-4 w-4 mr-2" />
          {t('buttons.add')}
        </Button>
      </div>
    </section>
  )
}