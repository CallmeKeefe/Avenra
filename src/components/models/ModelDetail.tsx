'use client'

import {
  ArrowDownToLine,
  CircleAlert,
  CircleCheck,
  Download,
  ExternalLink,
  HardDrive,
  Hourglass,
  Info,
  Pause,
  ShieldCheck,
} from 'lucide-react'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Notice } from '@/components/Notice'
import {
  CAPABILITY_LABEL_KEYS,
  estimateCompatibility,
  estimatedMemoryGb,
  getDefaultVariant,
  type ModelEntry,
} from '@/lib/models/catalog'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const PLANNED_STATES = [
  { key: 'models.plannedAvailable', icon: CircleCheck },
  { key: 'models.plannedQueued', icon: Hourglass },
  { key: 'models.plannedDownloading', icon: ArrowDownToLine },
  { key: 'models.plannedPaused', icon: Pause },
  { key: 'models.plannedVerifying', icon: ShieldCheck },
  { key: 'models.plannedInstalled', icon: HardDrive },
  { key: 'models.plannedFailed', icon: CircleAlert },
] as const

const COMPAT_KEYS = {
  unknown: 'models.compatUnknown',
  'may-fit': 'models.compatMayFit',
  'too-large': 'models.compatTooLarge',
} as const

interface ModelDetailProps {
  model: ModelEntry
  memoryGb: number | null
}

export function ModelDetail({ model, memoryGb }: ModelDetailProps) {
  const { t } = useTranslation()
  const variant = getDefaultVariant(model)
  const compat = estimateCompatibility(model, memoryGb)

  const fields: { labelKey: string; value: string }[] = [
    { labelKey: 'models.fieldProvider', value: model.provider },
    { labelKey: 'models.fieldFamily', value: model.family },
    { labelKey: 'models.fieldParameters', value: variant.params },
    { labelKey: 'models.fieldSize', value: variant.sizeLabel },
    { labelKey: 'models.fieldContext', value: variant.contextLabel },
    { labelKey: 'models.fieldQuantization', value: model.quantization },
    { labelKey: 'models.fieldVision', value: model.vision ? t('models.yes') : t('models.no') },
    { labelKey: 'models.fieldAudio', value: model.audio ? t('models.yes') : t('models.no') },
    { labelKey: 'models.fieldLanguages', value: model.languages },
    { labelKey: 'models.fieldLicense', value: model.license },
    { labelKey: 'models.fieldRuntime', value: model.runtime },
    {
      labelKey: 'models.fieldHardware',
      value: model.hardware ?? t('models.hardwareEstimate', { gb: estimatedMemoryGb(model) }),
    },
  ]

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {model.provider} · {model.family}
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-foreground/90">{model.summary}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {model.tasks.map((task) => (
            <span
              key={task}
              className="rounded-full border border-border bg-surface-muted/60 px-2.5 py-1 text-[11px] font-medium text-foreground/80"
            >
              {t(CAPABILITY_LABEL_KEYS[task])}
            </span>
          ))}
        </div>
      </div>

      <Notice tone="warning" title={t('models.downloadDisabled')}>
        {t('models.downloadDisabledReason')}
      </Notice>

      <div className="rounded-[14px] border border-border bg-surface-muted/60 p-4">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {t('models.compatTitle')}
        </p>
        <p
          className={cn(
            'mt-1.5 text-[14px] font-semibold',
            compat === 'may-fit' && 'text-[hsl(var(--evidence-supported-text))]',
            compat === 'too-large' && 'text-[hsl(var(--evidence-mixed-text))]',
            compat === 'unknown' && 'text-foreground'
          )}
        >
          {t(COMPAT_KEYS[compat])}
        </p>
        <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{t('models.compatNote')}</p>
      </div>

      <dl className="grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.labelKey}>
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {t(field.labelKey)}
            </dt>
            <dd className="mt-1 break-words text-[13.5px] leading-snug text-foreground">{field.value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t('models.variantsTitle')}
        </h3>
        <ul className="mt-2.5 space-y-2">
          {model.variants.map((item) => (
            <li
              key={item.tag}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[12px] border border-border bg-surface-muted/40 px-3 py-2.5"
            >
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <code className="rounded-md bg-surface px-1.5 py-0.5 font-mono text-[12px] text-foreground">
                  {model.family}:{item.tag}
                </code>
                {item.isDefault ? (
                  <Badge variant="violet" size="sm">
                    {t('models.variantDefault')}
                  </Badge>
                ) : null}
                <span className="text-[12px] text-muted-foreground">
                  {item.params} · {item.input}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-foreground/85">
                <span>{item.sizeLabel}</span>
                <span className="text-muted-foreground">·</span>
                <span>{item.contextLabel}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[16px] border border-dashed border-border-strong bg-surface-muted/40 p-4">
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {t('models.downloadTitle')}
        </h3>
        <Button variant="primary" size="md" disabled className="mt-3 w-full">
          <Download className="h-4 w-4" aria-hidden="true" />
          {t('models.downloadDisabled')}
        </Button>
        <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{t('models.downloadDisabledReason')}</p>

        <div className="mt-4 border-t border-border pt-3.5">
          <p className="text-[12.5px] font-semibold text-foreground">{t('models.plannedTitle')}</p>
          <p className="mt-0.5 text-[12px] text-muted-foreground">{t('models.plannedBody')}</p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {PLANNED_STATES.map(({ key, icon: Icon }) => (
              <li
                key={key}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-[11.5px] text-muted-foreground"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {t(key)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <a
          href={model.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start rounded-md text-[13px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          {t('models.openSource')}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
          {t('models.catalogNote')}
        </p>
      </div>
    </div>
  )
}
