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
    tint: 'bg-violet-tint text-accent-strong',
    titleKey: 'preferencesPage.storageTitle',
    bodyKey: 'preferencesPage.storageBody',
  },
  {
    icon: Eye,
    tint: 'bg-teal-tint text-teal',
    titleKey: 'preferencesPage.privacyTitle',
    bodyKey: 'preferencesPage.privacyBody',
  },
  {
    icon: Sparkles,
    tint: 'bg-sand text-accent-strong',
    titleKey: 'preferencesPage.aiTitle',
    bodyKey: 'preferencesPage.aiBody',
    showAiLink: true,
  },
  {
    icon: RotateCcw,
    tint: 'bg-surface-muted text-accent-strong',
    titleKey: 'preferencesPage.motionTitle',
    bodyKey: 'preferencesPage.motionBody',
  },
] as const

export default function PreferencesView() {
  const { t, language, setLanguage } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('preferencesPage.eyebrow')}
          title={t('preferencesPage.title')}
          description={t('preferencesPage.lead')}
        />

        <section className="mt-10 max-w-3xl rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8">
          <div className="flex items-start gap-4">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-tint text-accent-strong"
              aria-hidden="true"
            >
              <Languages className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl text-foreground">{t('preferencesPage.languageTitle')}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {t('preferencesPage.languageBody')}
              </p>
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="sr-only">{t('preferencesPage.languageTitle')}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {LANGUAGE_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors',
                    language === option.value
                      ? 'border-accent bg-violet-tint'
                      : 'border-border bg-surface hover:border-border-strong hover:bg-surface-muted'
                  )}
                >
                  <input
                    type="radio"
                    name="language"
                    value={option.value}
                    checked={language === option.value}
                    onChange={() => setLanguage(option.value)}
                    className="h-4 w-4 accent-accent"
                  />
                  <span className="text-sm font-medium text-foreground">{t(option.labelKey)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {t('preferencesPage.languageNote')}
          </p>
        </section>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {INFORMATION_SECTIONS.map((section) => {
            const Icon = section.icon
            return (
              <section
                key={section.titleKey}
                className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
              >
                <span
                  className={cn(
                    'inline-flex h-11 w-11 items-center justify-center rounded-xl',
                    section.tint
                  )}
                  aria-hidden="true"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 text-xl leading-snug text-foreground">{t(section.titleKey)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {t(section.bodyKey)}
                </p>
                {'showAiLink' in section && section.showAiLink ? (
                  <a
                    href="https://github.com/CallmeKeefe/Avenra/blob/main/AI_USAGE.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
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
    </AppShell>
  )
}
