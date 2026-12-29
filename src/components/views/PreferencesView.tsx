'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  Boxes,
  Eye,
  FileJson,
  Languages,
  MessagesSquare,
  Monitor,
  Moon,
  MousePointerClick,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  Sun,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button, buttonStyles } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Switch } from '@/components/Switch'
import { Tabs, type TabItem } from '@/components/Tabs'
import { clearAllSessions, getAllSessions, getAllSessionsDetailed } from '@/lib/db'
import { usePreferences, type MotionChoice, type ThemeChoice } from '@/lib/preferences'
import { useTranslation, type Language } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const THEME_OPTIONS: { value: ThemeChoice; icon: LucideIcon; labelKey: string; hintKey: string }[] = [
  { value: 'system', icon: Monitor, labelKey: 'settings.themeSystem', hintKey: 'settings.themeSystemHint' },
  { value: 'light', icon: Sun, labelKey: 'settings.themeLight', hintKey: 'settings.themeLightHint' },
  { value: 'dark', icon: Moon, labelKey: 'settings.themeDark', hintKey: 'settings.themeDarkHint' },
]

const LANGUAGE_OPTIONS: { value: Language; labelKey: string }[] = [
  { value: 'en', labelKey: 'settings.english' },
  { value: 'id', labelKey: 'settings.indonesian' },
]

const MOTION_OPTIONS: { value: MotionChoice; icon: LucideIcon; labelKey: string; hintKey: string }[] = [
  { value: 'system', icon: Monitor, labelKey: 'settings.motionSystem', hintKey: 'settings.motionSystemHint' },
  { value: 'reduced', icon: RotateCcw, labelKey: 'settings.motionReduced', hintKey: 'settings.motionReducedHint' },
]

function OptionCard({
  name,
  checked,
  onChange,
  icon: Icon,
  label,
  hint,
  disabled = false,
}: {
  name: string
  checked: boolean
  onChange: () => void
  icon?: LucideIcon
  label: string
  hint?: string
  disabled?: boolean
}) {
  return (
    <label
      className={cn(
        'relative flex items-start gap-3 rounded-[14px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface',
        disabled ? 'cursor-not-allowed border-border bg-surface-muted/50 opacity-75' : 'cursor-pointer',
        !disabled &&
          (checked
            ? 'border-accent bg-violet-tint shadow-[0_2px_0_0_hsl(var(--accent)/0.35)]'
            : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted')
      )}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="sr-only"
      />
      <span
        className={cn(
          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
          checked ? 'border-accent bg-accent' : 'border-border-strong bg-surface'
        )}
        aria-hidden="true"
      >
        {checked ? <span className="h-2 w-2 rounded-full bg-accent-foreground" /> : null}
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            'flex items-center gap-1.5 text-[14.5px]',
            checked ? 'font-semibold text-accent-strong' : 'font-medium text-foreground'
          )}
        >
          {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
          {label}
        </span>
        {hint ? <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">{hint}</span> : null}
      </span>
    </label>
  )
}

export default function PreferencesView() {
  const { t, language, setLanguage } = useTranslation()
  const { theme, setTheme, motion, setMotion, resolvedTheme } = usePreferences()
  const [tab, setTab] = useState('appearance')
  const [sessionCount, setSessionCount] = useState<number | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const [clearing, setClearing] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [dataError, setDataError] = useState<string | null>(null)

  useEffect(() => {
    getAllSessions()
      .then((sessions) => setSessionCount(sessions.length))
      .catch(() => setSessionCount(null))
  }, [])

  const tabs: TabItem[] = [
    { id: 'appearance', label: t('settings.tabAppearance'), icon: Sun },
    { id: 'language', label: t('settings.tabLanguage'), icon: Languages },
    { id: 'accessibility', label: t('settings.tabAccessibility'), icon: Eye },
    { id: 'companion', label: t('settings.tabCompanion'), icon: MessagesSquare },
    { id: 'models', label: t('settings.tabModels'), icon: Boxes },
    { id: 'privacy', label: t('settings.tabPrivacy'), icon: ShieldCheck },
    { id: 'legal', label: t('settings.tabLegal'), icon: ScrollText },
  ]

  const exportSessions = async () => {
    setDataError(null)
    try {
      const all = await getAllSessionsDetailed()
      if (all.length === 0) {
        setAnnouncement(t('settings.exportEmpty'))
        return
      }
      const payload = {
        app: 'Avenra',
        exportedAt: new Date().toISOString(),
        note: 'Sessions are stored locally in this browser on this device. This export includes learning sessions only; Companion threads are not saved.',
        sessions: all,
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `avenra-sessions-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      URL.revokeObjectURL(url)
      setAnnouncement(t('settings.exportDone'))
    } catch (error) {
      console.error('[v0] Session export failed:', error)
      setDataError(t('settings.exportError'))
    }
  }

  const clearSessions = async () => {
    setClearing(true)
    setDataError(null)
    try {
      await clearAllSessions()
      setSessionCount(0)
      setConfirmClear(false)
      setAnnouncement(t('settings.clearDone'))
    } catch (error) {
      console.error('[v0] Clearing sessions failed:', error)
      setDataError(t('settings.clearError'))
    } finally {
      setClearing(false)
    }
  }

  const panelProps = (id: string) => ({
    id: `settings-tabs-panel-${id}`,
    role: 'tabpanel' as const,
    'aria-labelledby': `settings-tabs-tab-${id}`,
    tabIndex: 0,
    hidden: tab !== id,
    className: 'mt-6 focus-visible:outline-none',
  })

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={t('settings.eyebrow')} title={t('settings.title')} description={t('settings.lead')} />
        <p className="mt-4 flex items-start gap-2 text-[12.5px] text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong" aria-hidden="true" />
          {t('settings.savedNote')}
        </p>

        <Tabs
          items={tabs}
          value={tab}
          onChange={setTab}
          idBase="settings-tabs"
          label={t('settings.navLabel')}
          className="mt-7"
        />

        {dataError ? (
          <p
            role="alert"
            className="mt-4 rounded-[12px] border border-[hsl(var(--evidence-contradicted-border))] bg-[hsl(var(--evidence-contradicted-bg))] px-3.5 py-2.5 text-[13px] font-medium text-[hsl(var(--evidence-contradicted-text))]"
          >
            {dataError}
          </p>
        ) : null}

        {/* Appearance */}
        <div {...panelProps('appearance')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{t('settings.appearanceTitle')}</h2>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              {t('settings.appearanceBody')}
            </p>

            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {t('settings.themeLabel')}
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {THEME_OPTIONS.map((option) => (
                  <OptionCard
                    key={option.value}
                    name="theme"
                    checked={theme === option.value}
                    onChange={() => setTheme(option.value)}
                    icon={option.icon}
                    label={t(option.labelKey)}
                    hint={t(option.hintKey)}
                  />
                ))}
              </div>
              <p className="mt-3 text-[12.5px] text-muted-foreground">
                {t('settings.themeCurrent', {
                  theme: t(resolvedTheme === 'dark' ? 'settings.themeDarkValue' : 'settings.themeLightValue'),
                })}
              </p>
            </fieldset>

            <div className="mt-6 border-t border-border pt-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {t('settings.previewTitle')}
              </p>
              <div className="mt-3 rounded-[16px] border border-border bg-background p-5">
                <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-strong">
                  <span className="h-px w-6 bg-accent" aria-hidden="true" />
                  {t('app.title')}
                </p>
                <p className="mt-3 font-serif text-[1.65rem] leading-tight text-foreground">{t('app.tagline')}</p>
                <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-muted-foreground">
                  {t('settings.previewBody')}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className={buttonStyles({ size: 'sm' })} aria-hidden="true">
                    {t('overview.inquiryAction')}
                  </span>
                  <Badge variant="violet" size="sm">
                    {t('common.completed')}
                  </Badge>
                  <Badge variant="teal" size="sm">
                    {t('evidenceLabels.Supported')}
                  </Badge>
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--stage-challenge))]" aria-hidden="true" />
                    {t('stages.verify')}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Language */}
        <div {...panelProps('language')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
                <Languages className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{t('settings.languageTitle')}</h2>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                  {t('settings.languageBody')}
                </p>
              </div>
            </div>
            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="sr-only">{t('settings.languageTitle')}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {LANGUAGE_OPTIONS.map((option) => (
                  <OptionCard
                    key={option.value}
                    name="language"
                    checked={language === option.value}
                    onChange={() => setLanguage(option.value)}
                    label={t(option.labelKey)}
                  />
                ))}
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
                {t('settings.languageNote')}
              </p>
            </fieldset>
          </section>
        </div>

        {/* Accessibility */}
        <div {...panelProps('accessibility')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{t('settings.accessibilityTitle')}</h2>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              {t('settings.accessibilityBody')}
            </p>

            <fieldset className="mt-6 border-t border-border pt-5">
              <legend className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {t('settings.motionLabel')}
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {MOTION_OPTIONS.map((option) => (
                  <OptionCard
                    key={option.value}
                    name="motion"
                    checked={motion === option.value}
                    onChange={() => setMotion(option.value)}
                    icon={option.icon}
                    label={t(option.labelKey)}
                    hint={t(option.hintKey)}
                  />
                ))}
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">{t('settings.motionNote')}</p>
            </fieldset>

            <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
              <div className="rounded-[14px] border border-border bg-surface-muted/50 p-4">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                  <Eye className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                  {t('settings.focusTitle')}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{t('settings.focusBody')}</p>
              </div>
              <div className="rounded-[14px] border border-border bg-surface-muted/50 p-4">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                  <MousePointerClick className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                  {t('settings.targetsTitle')}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{t('settings.targetsBody')}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Companion & voice */}
        <div {...panelProps('companion')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{t('settings.companionTitle')}</h2>
              <Badge variant="sand" size="sm">
                {t('settings.companionStatus')}
              </Badge>
            </div>
            <Notice className="mt-4">{t('settings.companionBody')}</Notice>

            <fieldset className="mt-6 border-t border-border pt-5" disabled aria-describedby="coaching-planned-note">
              <legend className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {t('settings.coachingStyle')}
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                <OptionCard name="coaching" checked onChange={() => undefined} disabled label={t('settings.coachingSocratic')} />
                <OptionCard name="coaching" checked={false} onChange={() => undefined} disabled label={t('settings.coachingExplain')} />
                <OptionCard name="coaching" checked={false} onChange={() => undefined} disabled label={t('settings.coachingConcise')} />
              </div>
              <p id="coaching-planned-note" className="mt-3 flex items-center gap-2 text-[12px] text-muted-foreground">
                <Badge variant="outline" size="sm">
                  {t('settings.planned')}
                </Badge>
                {t('settings.companionStatus')}
              </p>
            </fieldset>

            <div className="mt-4 divide-y divide-border border-t border-border pt-1">
              <Switch
                checked={false}
                onChange={() => undefined}
                disabled
                label={t('settings.voiceReply')}
                description={t('settings.voiceNone')}
                disabledNote={`${t('settings.planned')} — ${t('settings.companionStatus')}`}
              />
              <Switch
                checked={false}
                onChange={() => undefined}
                disabled
                label={t('settings.handsFree')}
                description={t('settings.handsFreeDesc')}
                disabledNote={`${t('settings.planned')} — ${t('settings.companionStatus')}`}
              />
            </div>
          </section>
        </div>

        {/* Models */}
        <div {...panelProps('models')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong" aria-hidden="true">
                <Boxes className="h-[18px] w-[18px]" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">
                    {t('settings.modelsTitle')}
                  </h2>
                  <Badge variant="sand" size="sm">
                    {t('settings.modelsStatus')}
                  </Badge>
                </div>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                  {t('settings.modelsBody')}
                </p>
                <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
                  {t('settings.modelsNote')}
                </p>
                <Link href="/models" className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-4' })}>
                  {t('settings.modelsOpen')}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Privacy & data */}
        <div {...panelProps('privacy')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-tint text-teal" aria-hidden="true">
                <ShieldCheck className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">
                  {t('settings.privacyTitle')}
                </h2>
                <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
                  {t('settings.privacyBody')}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-[16px] border border-border bg-surface-muted/50 p-4 sm:p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {t('settings.inventoryTitle')}
              </p>
              <dl className="mt-3 divide-y divide-border text-[13.5px]">
                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted-foreground">{t('settings.inventorySessions')}</dt>
                  <dd className="font-medium text-foreground">
                    {sessionCount === null ? '…' : t('settings.inventorySessionsValue', { count: sessionCount })}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted-foreground">{t('settings.inventoryPreferences')}</dt>
                  <dd className="font-medium text-foreground">{t('settings.inventoryPreferencesValue')}</dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <dt className="text-muted-foreground">{t('settings.inventoryCookies')}</dt>
                  <dd className="font-medium text-foreground">{t('settings.inventoryCookiesValue')}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col rounded-[16px] border border-border p-4">
                <p className="flex items-center gap-2 text-[14px] font-semibold text-foreground">
                  <FileJson className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                  {t('settings.exportTitle')}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{t('settings.exportBody')}</p>
                <Button variant="secondary" size="sm" onClick={() => void exportSessions()} className="mt-4 self-start">
                  {t('settings.exportAction')}
                </Button>
              </div>

              <div className="flex flex-col rounded-[16px] border border-border p-4">
                <p className="flex items-center gap-2 text-[14px] font-semibold text-foreground">
                  <Trash2 className="h-4 w-4 text-[hsl(var(--evidence-contradicted-text))]" aria-hidden="true" />
                  {t('settings.clearTitle')}
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{t('settings.clearBody')}</p>
                {confirmClear ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 rounded-[12px] border border-border bg-surface-muted p-2">
                    <span className="px-1.5 text-[12.5px] font-medium text-foreground">
                      {t('settings.clearConfirm')}
                    </span>
                    <Button variant="danger" size="sm" disabled={clearing} onClick={() => void clearSessions()}>
                      {t('settings.clearAction')}
                    </Button>
                    <Button variant="ghost" size="sm" disabled={clearing} onClick={() => setConfirmClear(false)}>
                      {t('settings.clearKeep')}
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4 self-start"
                    onClick={() => setConfirmClear(true)}
                  >
                    {t('settings.clearAction')}
                  </Button>
                )}
              </div>
            </div>

            {announcement ? (
              <p
                role="status"
                className="mt-4 rounded-[12px] border border-[hsl(var(--evidence-supported-border))] bg-[hsl(var(--evidence-supported-bg))] px-3.5 py-2.5 text-[13px] font-medium text-[hsl(var(--evidence-supported-text))]"
              >
                {announcement}
              </p>
            ) : null}

            <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">{t('settings.dataFootnote')}</p>
          </section>
        </div>

        {/* Legal */}
        <div {...panelProps('legal')}>
          <section className="rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7">
            <h2 className="font-serif text-[1.65rem] leading-tight text-foreground">{t('settings.legalTitle')}</h2>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
              {t('settings.legalBody')}
            </p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-surface px-4 py-3.5 text-[14px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                    {t('settings.privacyPolicy')}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-surface px-4 py-3.5 text-[14px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ScrollText className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                    {t('settings.termsOfService')}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/CallmeKeefe/Avenra/blob/main/AI_USAGE.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-surface px-4 py-3.5 text-[14px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileJson className="h-4 w-4 text-accent-strong" aria-hidden="true" />
                    {t('settings.aiDisclosure')}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </AppShell>
  )
}
