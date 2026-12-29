'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import {
  Boxes,
  ChevronRight,
  Cpu,
  ExternalLink,
  HardDrive,
  Info,
  MemoryStick,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Dialog } from '@/components/Dialog'
import { Input } from '@/components/Input'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { ModelDetail } from '@/components/models/ModelDetail'
import { bytesToGb, formatGb } from '@/lib/media'
import {
  CAPABILITY_LABEL_KEYS,
  CAPABILITY_ORDER,
  MODEL_CATALOG,
  estimateCompatibility,
  filterModels,
  getDefaultVariant,
  type CapabilityFilter,
  type ModelCapability,
  type SizeFilter,
} from '@/lib/models/catalog'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface HardwareInfo {
  loaded: boolean
  cores: number | null
  memoryGb: number | null
  storage: { freeGb: number; totalGb: number } | null
}

const INITIAL_HARDWARE: HardwareInfo = { loaded: false, cores: null, memoryGb: null, storage: null }

const SIZE_FILTERS: { value: SizeFilter; key: string }[] = [
  { value: 'all', key: 'models.all' },
  { value: 'small', key: 'models.sizeSmall' },
  { value: 'medium', key: 'models.sizeMedium' },
  { value: 'large', key: 'models.sizeLarge' },
]

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'h-9 whitespace-nowrap rounded-full border px-3.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        active
          ? 'border-accent bg-violet-tint text-accent-strong shadow-[0_2px_0_0_hsl(var(--accent)/0.35)]'
          : 'border-border bg-surface text-foreground/80 hover:border-border-strong hover:bg-surface-muted'
      )}
    >
      {children}
    </button>
  )
}

export default function ModelsView() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [capability, setCapability] = useState<CapabilityFilter>('all')
  const [size, setSize] = useState<SizeFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hardware, setHardware] = useState<HardwareInfo>(INITIAL_HARDWARE)

  useEffect(() => {
    let cancelled = false
    const nav = navigator as Navigator & { deviceMemory?: number }
    const cores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency > 0 ? nav.hardwareConcurrency : null
    const memoryGb = typeof nav.deviceMemory === 'number' && nav.deviceMemory > 0 ? nav.deviceMemory : null
    setHardware((current) => ({ ...current, loaded: true, cores, memoryGb }))

    if (nav.storage && typeof nav.storage.estimate === 'function') {
      nav.storage
        .estimate()
        .then((estimate) => {
          if (cancelled) return
          if (typeof estimate.quota === 'number' && estimate.quota > 0) {
            const totalGb = bytesToGb(estimate.quota)
            const usedGb = bytesToGb(estimate.usage ?? 0)
            setHardware((current) => ({
              ...current,
              storage: { freeGb: Math.max(totalGb - usedGb, 0), totalGb },
            }))
          }
        })
        .catch(() => undefined)
    }
    return () => {
      cancelled = true
    }
  }, [])

  const models = useMemo(
    () => filterModels(MODEL_CATALOG, { query, capability, size }),
    [query, capability, size]
  )
  const selectedModel = MODEL_CATALOG.find((model) => model.id === selectedId) ?? null
  const filtersActive = query.trim() !== '' || capability !== 'all' || size !== 'all'

  const resetFilters = () => {
    setQuery('')
    setCapability('all')
    setSize('all')
  }

  const hardwareCells = [
    {
      icon: Cpu,
      label: t('models.coresLabel'),
      value: hardware.cores ? String(hardware.cores) : t('models.unknown'),
    },
    {
      icon: MemoryStick,
      label: t('models.memoryLabel'),
      value: hardware.memoryGb ? t('models.memoryValue', { gb: formatGb(hardware.memoryGb) }) : t('models.unknown'),
    },
    {
      icon: HardDrive,
      label: t('models.storageLabel'),
      value: hardware.storage
        ? t('models.storageValue', {
            free: formatGb(hardware.storage.freeGb),
            total: formatGb(hardware.storage.totalGb),
          })
        : t('models.storageUnknown'),
    },
    {
      icon: ShieldCheck,
      label: t('models.runtimeLabel'),
      value: t('models.runtimeValue'),
    },
  ]

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <PageHeader eyebrow={t('models.eyebrow')} title={t('models.title')} description={t('models.lead')} />
          <Badge
            variant="sand"
            icon={<Boxes className="h-3.5 w-3.5" aria-hidden="true" />}
            className="w-fit shrink-0"
          >
            {t('models.badge')}
          </Badge>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-border bg-surface p-4">
          <div><p className="text-sm font-semibold text-foreground">Explore and run models</p><p className="mt-1 text-xs text-muted-foreground">Search the live Hugging Face catalogue, then open the local text and speech runtimes.</p></div>
          <div className="flex flex-wrap gap-2">
            <Link href="/models/explore" className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-surface-muted">Explore models <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/models/local" className="inline-flex items-center rounded-full bg-ink px-4 py-2 text-sm font-medium text-ink-foreground hover:opacity-90">Local Model Hub <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" /></Link>
            <Link href="/models/local/speech" className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-surface-muted">Speech Studio</Link>
            <Link href="/models/local/runtime" className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-surface-muted">Local AI Preview</Link>
          </div>
        </div>

        <Notice tone="warning" className="mt-6 max-w-4xl" title={t('models.noticeTitle')}>
          {t('models.noticeBody')}
        </Notice>

        {/* Hardware check: real, limited browser signals only */}
        <section
          aria-labelledby="hardware-heading"
          className="mt-8 overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper"
        >
          <div className="flex items-start gap-3.5 p-5 sm:p-6">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
              <Cpu className="h-[18px] w-[18px]" />
            </span>
            <div>
              <h2 id="hardware-heading" className="font-serif text-[1.5rem] leading-tight text-foreground">
                {t('models.hardwareTitle')}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                {t('models.hardwareBody')}
              </p>
            </div>
          </div>
          <dl className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {hardwareCells.map((cell, index) => {
              const Icon = cell.icon
              return (
                <div
                  key={cell.label}
                  className={cn(
                    'border-border p-4 sm:p-5',
                    index > 0 && 'border-t sm:border-t-0',
                    index % 2 === 1 && 'sm:border-l',
                    index >= 2 && 'sm:border-t lg:border-t-0',
                    index === 2 && 'lg:border-l',
                    index === 3 && 'lg:border-l'
                  )}
                >
                  <dt className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {cell.label}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">
                    {hardware.loaded ? cell.value : '…'}
                  </dd>
                </div>
              )
            })}
          </dl>
          <p className="border-t border-border px-5 py-3 text-[11.5px] leading-relaxed text-muted-foreground sm:px-6">
            {t('models.browserNote')}
          </p>
        </section>

        {/* Toolbar */}
        <section className="mt-10" aria-labelledby="catalog-heading">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                {t('models.catalogEyebrow')}
              </p>
              <h2 id="catalog-heading" className="mt-3 font-serif text-[1.75rem] leading-tight text-foreground sm:text-[2.1rem]">
                {t('models.catalogTitle')}
              </h2>
            </div>
            <p role="status" className="text-[13px] text-muted-foreground">
              {models.length === 1 ? t('models.resultsCountOne') : t('models.resultsCount', { count: models.length })}
            </p>
          </div>

          <div className="mt-5">
            <label htmlFor="model-search" className="sr-only">
              {t('models.searchLabel')}
            </label>
            <div className="relative max-w-lg">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="model-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('models.searchPlaceholder')}
                className="pl-10 pr-10"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('models.resetFilters')}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="mt-4 space-y-3">
              <div role="group" aria-label={t('models.filterCapability')}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {t('models.filterCapability')}
                </p>
                <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
                  <FilterChip active={capability === 'all'} onClick={() => setCapability('all')}>
                    {t('models.all')}
                  </FilterChip>
                  {CAPABILITY_ORDER.map((item: ModelCapability) => (
                    <FilterChip
                      key={item}
                      active={capability === item}
                      onClick={() => setCapability(item)}
                    >
                      {t(CAPABILITY_LABEL_KEYS[item])}
                    </FilterChip>
                  ))}
                </div>
              </div>
              <div role="group" aria-label={t('models.filterSize')}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {t('models.filterSize')}
                </p>
                <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
                  {SIZE_FILTERS.map((option) => (
                    <FilterChip
                      key={option.value}
                      active={size === option.value}
                      onClick={() => setSize(option.value)}
                    >
                      {t(option.key)}
                    </FilterChip>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Catalog list */}
          <div className="mt-6">
            {models.length === 0 ? (
              <div className="rounded-[20px] border border-dashed border-border-strong bg-surface-muted/50 px-6 py-10 text-center">
                <p className="font-serif text-[1.5rem] leading-snug text-foreground">{t('models.emptyTitle')}</p>
                <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
                  {t('models.emptyBody')}
                </p>
                {filtersActive ? (
                  <Button variant="secondary" size="sm" className="mt-4" onClick={resetFilters}>
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('models.resetFilters')}
                  </Button>
                ) : null}
              </div>
            ) : (
              <ul className="overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
                {models.map((model, index) => {
                  const compat = estimateCompatibility(model, hardware.memoryGb)
                  const defaultVariant = getDefaultVariant(model)
                  return (
                    <li key={model.id} className={cn(index > 0 && 'border-t border-border')}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(model.id)}
                        aria-haspopup="dialog"
                        className="group flex w-full flex-col gap-3 px-4 py-4 text-left transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:flex-row sm:items-center sm:gap-6 sm:px-6 sm:py-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <span className="font-serif text-[1.4rem] leading-none text-foreground group-hover:text-accent-strong">
                              {model.name}
                            </span>
                            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                              {model.provider}
                            </span>
                            {compat === 'may-fit' ? (
                              <Badge variant="teal" size="sm">
                                {t('models.compatMayFit')}
                              </Badge>
                            ) : compat === 'too-large' ? (
                              <Badge variant="sand" size="sm">
                                {t('models.compatTooLarge')}
                              </Badge>
                            ) : null}
                          </div>
                          <p className="mt-2 line-clamp-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                            {model.summary}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {model.tasks.map((task) => (
                              <span
                                key={task}
                                className="rounded-full border border-border bg-surface-muted/60 px-2 py-0.5 text-[10.5px] font-medium text-foreground/80"
                              >
                                {t(CAPABILITY_LABEL_KEYS[task])}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                          <dl className="flex gap-5 text-[12px]">
                            <div>
                              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                {t('models.tableSize')}
                              </dt>
                              <dd className="mt-0.5 whitespace-nowrap font-medium text-foreground">{defaultVariant.sizeLabel}</dd>
                            </div>
                            <div>
                              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                {t('models.tableContext')}
                              </dt>
                              <dd className="mt-0.5 whitespace-nowrap font-medium text-foreground">{defaultVariant.contextLabel}</dd>
                            </div>
                          </dl>
                          <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11.5px] font-medium text-accent-strong transition-colors group-hover:border-accent">
                            {t('models.viewDetails')}
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground sm:flex-row sm:items-start sm:justify-between sm:gap-6">
            <p className="flex max-w-3xl items-start gap-2">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
              {t('models.sourceNote')}
            </p>
            <a
              href="https://ollama.com/library"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              ollama.com/library
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>

      <Dialog
        open={selectedModel !== null}
        onClose={() => setSelectedId(null)}
        variant="sheet"
        title={selectedModel ? selectedModel.name : t('models.detailTitle')}
        description={selectedModel ? t('models.detailDescription', { name: selectedModel.name }) : undefined}
        closeLabel={t('common.close')}
      >
        {selectedModel ? <ModelDetail model={selectedModel} memoryGb={hardware.memoryGb} /> : null}
      </Dialog>
    </AppShell>
  )
}
