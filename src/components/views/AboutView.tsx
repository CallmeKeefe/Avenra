'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { buttonStyles } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'
import { useTranslation } from '@/lib/i18n/use-translation'

const AI_USAGE_URL = 'https://github.com/CallmeKeefe/Avenra/blob/main/AI_USAGE.md'

export default function AboutView() {
  const { t } = useTranslation()

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader
          eyebrow={t('navigation.about')}
          title={t('about.title')}
          description={t('about.description')}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="min-w-0">
            <section className="border-t border-border-strong pt-6">
              <h2 className="text-[1.65rem] leading-tight text-foreground">{t('about.howItWorks')}</h2>
              <p className="mt-3 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
                {t('about.howItWorksBody')}
              </p>
            </section>

            <section className="mt-9 border-t border-border pt-6">
              <h2 className="text-[1.65rem] leading-tight text-foreground">
                {t('about.independentThinking')}
              </h2>
              <ul className="mt-4 space-y-3">
                {[
                  'about.independent1',
                  'about.independent2',
                  'about.independent3',
                  'about.independent4',
                ].map((key) => (
                  <li key={key} className="flex gap-3 text-[15px] leading-relaxed text-foreground/85">
                    <span
                      className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-9 border-t border-border pt-6">
              <h2 className="text-[1.65rem] leading-tight text-foreground">{t('about.privacy')}</h2>
              <p className="mt-3 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
                {t('about.privacyBody')}
              </p>
            </section>

            <section className="mt-9 border-t border-border pt-6">
              <h2 className="text-[1.65rem] leading-tight text-foreground">{t('about.aiUsage')}</h2>
              <p className="mt-3 max-w-2xl text-pretty text-[15.5px] leading-relaxed text-muted-foreground">
                {t('about.aiUsageBody')}
              </p>
              <a
                href={AI_USAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md text-[13.5px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t('about.aiLink')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>
          </div>

          <aside className="h-fit rounded-[22px] bg-ink p-6 text-ink-foreground shadow-desk sm:p-7 lg:sticky lg:top-10">
            <h2 className="font-serif text-[1.7rem] leading-tight text-ink-foreground">
              {t('about.currentLimits')}
            </h2>
            <ul className="mt-4 space-y-3">
              {['about.limitAi', 'about.limitStorage', 'about.limitRetrieval'].map((key) => (
                <li key={key} className="flex gap-3 text-[13.5px] leading-relaxed text-ink-foreground/90">
                  <span
                    className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--stage-challenge))]"
                    aria-hidden="true"
                  />
                  <span>{t(key)}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/think"
              className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-6' })}
            >
              {t('navigation.think')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </AppShell>
  )
}
