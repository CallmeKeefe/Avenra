'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { StageRail } from '@/components/StageRail'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle, getStageCompletion } from '@/lib/session-utils'
import { STAGE_ORDER, type LearningSession, type StageId } from '@/types/session'
import { useWorkspace } from './WorkspaceContext'

interface SessionHeaderProps {
  session: LearningSession
}

export default function SessionHeader({ session }: SessionHeaderProps) {
  const { t } = useTranslation()
  const { currentStage, setCurrentStage } = useWorkspace()
  const title = getSessionDisplayTitle(session)
  const completion = getStageCompletion(session)
  const completedStages = STAGE_ORDER.filter((stage) => completion[stage])

  const handleSelect = (stage: StageId) => setCurrentStage(stage)

  return (
    <header className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('navigation.overview')}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {session.completed ? (
            <Badge variant="teal" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
              {t('common.completed')}
            </Badge>
          ) : null}
          <Badge variant="outline" icon={<Info className="h-3.5 w-3.5" />}>
            {t('common.temporary')}
          </Badge>
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
          {t('thinkPage.eyebrow')}
        </p>
        <p className="mt-1.5 max-w-2xl break-words font-serif text-[1.7rem] leading-[1.15] text-foreground sm:text-[2.15rem]">
          {title}
        </p>
      </div>

      <StageRail
        currentStage={currentStage}
        completedStages={completedStages}
        onSelectStage={handleSelect}
        className="border-y border-border py-5"
      />
    </header>
  )
}
