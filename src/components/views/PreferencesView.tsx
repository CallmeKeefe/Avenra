'use client'

import { ArrowUpRight, Eye, Languages, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { PageHeader } from '@/components/PageHeader'
import { useTranslation, type Language } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const LANGUAGE_OPTIONS: { value: Language; labelKey: string }[] = [
  { value: 'en', labelKey: 'preferencesPage.english' },
  { value: 'id', labelKey: 'preferencesPage.indonesian' },
]

const INFORMATION_SECTIONS = [
  {
    icon: ShieldCheck,
    tone: 'text-accent-strong',
    titleKey: 'preferencesPage.storageTitle',
    bodyKey: 'preferencesPage.storageBody',
  },
  {
    icon: Eye,
    tone: 'text-teal',
    titleKey: 'preferencesPage.privacyTitle',
    bodyKey: 'preferencesPage.privacyBody',
  },
  {
    icon: Sparkles,
    tone: 'text-[hsl(var(--stage-challenge))]',
    titleKey: 'preferencesPage.aiTitle',
    bodyKey: 'preferencesPage.aiBody',
    showAiLink: true,
  },
  {
    icon: RotateCcw,
    tone: 'text-muted-foreground',
    titleKey: 'preferencesPage.motionTitle',
    bodyKey: 'preferencesPage.motionBody',
  },
] as const

export default function PreferencesView() {
  const { t, language, setLanguage } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader
          eyebrow={t('preferencesPage.eyebrow')}
          title={t('preferencesPage.title')}
          description={t('preferencesPage.lead')}
        />

        <section className="mt-10 max-w-3xl overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
          <div className="flex items-start gap-4 p-5 sm:p-7">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-tint text-accent-strong"
              aria-hidden="true"
            >
              <Languages className="h-[18px] w-[18px]" />
            </span>
            <div>
              <h2 className="text-[1.65rem] leading-tight text-foreground">
                {t('preferencesPage.languageTitle')}
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                {t('preferencesPage.languageBody')}
              </p>
            </div>
          </div>

          <fieldset className="border-t border-border p-5 sm:p-7">
            <legend className="sr-only">{t('preferencesPage.languageTitle')}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {LANGUAGE_OPTIONS.map((option) => {
                const active = language === option.value
                return (
                  <label
                    key={option.value}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-[14px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-surface',
                      active
                        ? 'border-accent bg-violet-tint shadow-[0_2px_0_0_hsl(var(--accent)/0.35)]'
                        : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                    )}
                  >
                    <input
                      type="radio"
                      name="language"
                      value={option.value}
                      checked={active}
                      onChange={() => setLanguage(option.value)}
                      className="sr-only"
                    />
                    <span
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                        active ? 'border-accent bg-accent' : 'border-border-strong bg-surface'
                      )}
                      aria-hidden="true"
                    >
                      {active ? <span className="h-2 w-2 rounded-full bg-accent-foreground" /> : null}
                    </span>
                    <span className={cn('text-[15px]', active ? 'font-semibold text-accent-strong' : 'font-medium text-foreground')}>
                      {t(option.labelKey)}
                    </span>
                  </label>
                )
              })}
            </div>
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
              {t('preferencesPage.languageNote')}
            </p>
          </fieldset>
        </section>

        <div className="mt-8 overflow-hidden rounded-[20px] border border-border bg-surface shadow-paper">
          <div className="grid md:grid-cols-2">
            {INFORMATION_SECTIONS.map((section, index) => {
              const Icon = section.icon
              return (
                <section
                  key={section.titleKey}
                  className={cn(
                    'p-5 sm:p-7',
                    index > 0 && 'border-t border-border',
                    index % 2 === 1 && 'md:border-l',
                    index >= 2 && 'md:border-t'
                  )}
                >
                  <Icon className={cn('h-5 w-5', section.tone)} aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-[1.5rem] leading-tight text-foreground">
                    {t(section.titleKey)}
                  </h2>
                  <p className="mt-2.5 max-w-md text-[14px] leading-relaxed text-muted-foreground">
                    {t(section.bodyKey)}
                  </p>
                  {'showAiLink' in section && section.showAiLink ? (
                    <a
                      href="https://github.com/CallmeKeefe/Avenra/blob/main/AI_USAGE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-md text-[13px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                    >
                      {t('preferencesPage.aiLink')}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
