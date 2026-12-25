'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { useWorkspace } from './WorkspaceContext'
import type { StageId } from '@/types/session'

interface StageInfo {
  id: StageId
  label: string
}

const STAGES: StageInfo[] = [
  { id: 'encounter', label: 'Encounter' },
  { id: 'think', label: 'Think' },
  { id: 'attempt', label: 'Attempt' },
  { id: 'investigate', label: 'Investigate' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'verify', label: 'Verify' },
  { id: 'reflect', label: 'Reflect' },
]

export default function SessionHeader() {
  const { t } = useTranslation()
  const { currentStage, setCurrentStage } = useWorkspace()
  const currentIndex = STAGES.findIndex(s => s.id === currentStage)

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentStage(STAGES[currentIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (currentIndex < STAGES.length - 1) {
      setCurrentStage(STAGES[currentIndex + 1].id)
    }
  }

  return (
    <>
      {/* Header with Stage Progress */}
      <header className="border-b border-border bg-surface/50">
        <div className="mx-auto flex items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="text-sm text-secondary hover:text-primary transition-colors">
            ← {t('navigation.home')}
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="rounded-full bg-subtle p-1.5 hover:bg-border disabled:opacity-50 transition-colors"
              aria-label="Previous stage"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === STAGES.length - 1}
              className="rounded-full bg-subtle p-1.5 hover:bg-border disabled:opacity-50 transition-colors"
              aria-label="Next stage"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Stage Indicator */}
      <nav className="border-b border-border px-4 py-2 md:px-8">
        <div className="flex items-center gap-4 overflow-x-auto pb-2">
          {STAGES.map((stage, index) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setCurrentStage(stage.id)}
              aria-current={stage.id === currentStage ? 'step' : undefined}
              aria-label={`Go to ${t(`${stage.id}.title`)} stage`}
              className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium transition-all
                  ${index === currentIndex ? 'bg-accent text-background' :
                    index < currentIndex ? 'bg-success/20 text-success-foreground' :
                    'bg-subtle text-secondary'}`}
              >
                {index + 1}
              </span>
              <span
                className={`text-sm transition-colors
                  ${index === currentIndex ? 'text-accent font-medium' :
                    index < currentIndex ? 'text-success-foreground' : 'text-secondary'}`}
              >
                {t(`${stage.id}.title`)}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </>
  )
}