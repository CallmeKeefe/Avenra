'use client'

import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { Badge } from '@/components/Badge'
import { StageRail } from '@/components/StageRail'
import { getLedgerProgress } from '@/lib/ledger'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getSessionDisplayTitle, getStageCompletion } from '@/lib/session-utils'
import { cn } from '@/lib/utils'
import { STAGE_ORDER, type LearningSession, type StageId } from '@/types/session'
import { useWorkspace, type WorkspaceView } from './WorkspaceContext'

interface SessionHeaderProps {
  session: LearningSession
  view: WorkspaceView
  onViewChange: (view: WorkspaceView) => void
}

function ViewSwitch({
  view,
  onViewChange,
  recordedStages,
}: {
  view: WorkspaceView
  onViewChange: (view: WorkspaceView) => void
  recordedStages: number
}) {
  const { t } = useTranslation()
  const base =
    'inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
  const active = 'bg-ink text-ink-foreground'
  const inactive = 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'

  return (
    <div
      role="group"
      aria-label={t('ledger.viewLabel')}
      className="inline-flex items-center rounded-[10px] border border-border bg-surface p-0.5 shadow-[0_1px_0_0_hsl(var(--border))]"
    >
      <button
        type="button"
        aria-pressed={view === 'stage'}
        onClick={() => onViewChange('stage')}
        className={cn(base, view === 'stage' ? active : inactive)}
      >
        {t('ledger.tabStage')}
      </button>
      <button
        type="button"
        aria-pressed={view === 'ledger'}
        onClick={() => onViewChange('ledger')}
        className={cn(base, view === 'ledger' ? active : inactive)}
      >
        {t('ledger.tabLedger')}
        <span
          className={cn(
            'font-mono text-[11px] tabular-nums',
            view === 'ledger' ? 'text-ink-muted' : 'text-muted-foreground'
          )}
        >
          {recordedStages}/{STAGE_ORDER.length}
        </span>
      </button>
    </div>
  )
}

export default function SessionHeader({ session, view, onViewChange }: SessionHeaderProps) {
  const { t } = useTranslation()
  const { currentStage, setCurrentStage } = useWorkspace()
  const title = getSessionDisplayTitle(session)
  const completion = getStageCompletion(session)
  const completedStages = STAGE_ORDER.filter((stage) => completion[stage])
  const recordedStages = getLedgerProgress(session).recordedStages

  const handleSelect = (stage: StageId) => {
    onViewChange('stage')
    setCurrentStage(stage)
  }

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
          <ViewSwitch view={view} onViewChange={onViewChange} recordedStages={recordedStages} />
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
