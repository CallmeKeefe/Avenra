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
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-8 sm:px-6 lg:px-10 lg:pt-12">
        <PageHeader
          eyebrow={t('navigation.about')}
          title={t('about.title')}
          description={t('about.description')}
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-8">
            <section>
              <h2 className="text-2xl text-foreground">{t('about.howItWorks')}</h2>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                {t('about.howItWorksBody')}
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-foreground">{t('about.independentThinking')}</h2>
              <ul className="mt-3 space-y-2.5">
                {[
                  'about.independent1',
                  'about.independent2',
                  'about.independent3',
                  'about.independent4',
                ].map((key) => (
                  <li key={key} className="flex gap-2.5 text-base leading-relaxed text-muted-foreground">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{t(key)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl text-foreground">{t('about.privacy')}</h2>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                {t('about.privacyBody')}
              </p>
            </section>

            <section>
              <h2 className="text-2xl text-foreground">{t('about.aiUsage')}</h2>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                {t('about.aiUsageBody')}
              </p>
              <a
                href={AI_USAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t('about.aiLink')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>
          </div>

          <aside className="h-fit rounded-3xl bg-sand p-6 sm:p-7">
            <h2 className="font-serif text-2xl text-foreground">{t('about.currentLimits')}</h2>
            <ul className="mt-4 space-y-3">
              {['about.limitAi', 'about.limitStorage', 'about.limitRetrieval'].map((key) => (
                <li key={key} className="flex gap-2.5 text-sm leading-relaxed text-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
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
