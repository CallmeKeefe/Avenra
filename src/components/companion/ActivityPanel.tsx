'use client'

import {
  BookMarked,
  Check,
  CircleX,
  FileSearch,
  LoaderCircle,
  Play,
  Search,
  Square,
} from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import {
  AGENT_SEQUENCE,
  currentAgentStep,
  getPreviewTools,
  type PreviewPhase,
  type ToolId,
  type ToolStatus,
} from '@/lib/companion'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const TOOL_ICONS: Record<ToolId, typeof BookMarked> = {
  context: BookMarked,
  search: Search,
  read: FileSearch,
}

const TOOL_STATUS_KEYS: Record<ToolStatus, string> = {
  idle: 'companion.toolStatusIdle',
  active: 'companion.toolStatusActive',
  done: 'companion.toolStatusDone',
  blocked: 'companion.toolStatusBlocked',
  skipped: 'companion.toolStatusSkipped',
}

interface ActivityPanelProps {
  phase: PreviewPhase
  stepIndex: number
  onRun: () => void
  onStop: () => void
}

/** Scripted preview of the assistant lifecycle: every step and tool call is visible. */
export function ActivityPanel({ phase, stepIndex, onRun, onStop }: ActivityPanelProps) {
  const { t } = useTranslation()
  const tools = getPreviewTools(stepIndex, phase)
  const busy = phase === 'running' || phase === 'waiting'
  const activeStep = currentAgentStep(stepIndex)
  const activeId = phase === 'idle' ? null : phase === 'completed' ? 'completed' : activeStep.id

  return (
    <section
      aria-labelledby="agent-activity-heading"
      className="rounded-[20px] border border-border bg-surface p-5 shadow-paper"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
            {t('companion.previewTag')}
          </p>
          <h2 id="agent-activity-heading" className="mt-2 font-serif text-[1.3rem] leading-tight text-foreground">
            {t('companion.previewTitle')}
          </h2>
        </div>
        <Badge variant="neutral" size="sm">
          {t('companion.previewTag')}
        </Badge>
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{t('companion.previewBody')}</p>

      <Button
        variant={busy ? 'secondary' : 'primary'}
        size="md"
        className="mt-4 w-full"
        onClick={busy ? onStop : onRun}
      >
        {busy ? (
          <Square className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
        {busy
          ? t('companion.stopPreview')
          : phase === 'completed' || phase === 'failed'
            ? t('companion.rerunPreview')
            : t('companion.runPreview')}
      </Button>

      <p role="status" className="sr-only">
        {busy ? t(activeStep.labelKey) : phase === 'completed' ? t('companion.stateCompleted') : phase === 'failed' ? t('companion.stateFailed') : t('companion.stateIdle')}
      </p>

      <ol className="mt-5 space-y-0" aria-label={t('companion.previewTitle')}>
        {AGENT_SEQUENCE.map((step, index) => {
          const done =
            phase === 'completed' ||
            (phase === 'failed' && index < stepIndex) ||
            (phase !== 'idle' && phase !== 'failed' && index < stepIndex)
          const current = activeId === step.id && !done
          const failedCurrent = phase === 'failed' && step.id === 'waiting'
          const pending = phase === 'idle' || (!done && !current && !failedCurrent)
          return (
            <li
              key={step.id}
              aria-current={current ? 'step' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-[10px] px-2 py-1.5 text-[13px] transition-colors',
                current && 'bg-violet-tint text-accent-strong',
                failedCurrent && 'bg-[hsl(var(--evidence-contradicted-bg))] text-[hsl(var(--evidence-contradicted-text))]',
                pending && 'text-muted-foreground'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                  done && 'border-transparent bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
                  current && 'border-accent bg-surface text-accent-strong',
                  failedCurrent && 'border-transparent bg-transparent',
                  pending && 'border-border text-transparent'
                )}
              >
                {done ? (
                  <Check className="h-3 w-3" />
                ) : failedCurrent ? (
                  <CircleX className="h-4 w-4" />
                ) : current && busy ? (
                  <LoaderCircle className="h-3 w-3 animate-spin" />
                ) : null}
              </span>
              <span className={cn(current || failedCurrent ? 'font-medium' : '')}>{t(step.labelKey)}</span>
            </li>
          )
        })}
      </ol>

      <div className="mt-5 border-t border-border pt-4">
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t('companion.toolTitle')}
        </h3>
        <ul className="mt-2.5 space-y-2">
          {tools.map((tool) => {
            const Icon = TOOL_ICONS[tool.id]
            return (
              <li key={tool.id} className="flex items-center gap-2.5 text-[12.5px]">
                <Icon
                  className={cn('h-4 w-4 shrink-0', tool.status === 'active' ? 'text-accent-strong' : 'text-muted-foreground')}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1 truncate text-foreground/85">{t(tool.labelKey)}</span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-medium',
                    tool.status === 'active' && 'bg-violet-tint text-accent-strong',
                    tool.status === 'done' && 'bg-[hsl(var(--evidence-supported-bg))] text-[hsl(var(--evidence-supported-text))]',
                    tool.status === 'blocked' && 'bg-[hsl(var(--evidence-mixed-bg))] text-[hsl(var(--evidence-mixed-text))]',
                    tool.status === 'skipped' && 'bg-[hsl(var(--evidence-contradicted-bg))] text-[hsl(var(--evidence-contradicted-text))]',
                    tool.status === 'idle' && 'bg-surface-muted text-muted-foreground'
                  )}
                >
                  {t(TOOL_STATUS_KEYS[tool.status])}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {phase === 'completed' ? (
        <div
          role="status"
          className="mt-5 rounded-[14px] border border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] px-4 py-3 text-[hsl(var(--evidence-supported-text))]"
        >
          <p className="text-[13px] font-semibold">{t('companion.previewCompletedTitle')}</p>
          <p className="mt-1 text-[12px] leading-relaxed">{t('companion.previewCompletedBody')}</p>
        </div>
      ) : null}

      {phase === 'failed' ? (
        <div
          role="status"
          className="mt-5 rounded-[14px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-4 py-3 text-[hsl(var(--evidence-contradicted-text))]"
        >
          <p className="text-[13px] font-semibold">{t('companion.stateFailed')}</p>
          <p className="mt-1 text-[12px] leading-relaxed">{t('companion.previewFailedBody')}</p>
        </div>
      ) : null}

      <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">{t('companion.previewFootnote')}</p>
    </section>
  )
}
