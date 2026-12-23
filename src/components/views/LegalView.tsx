'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, FileText, ScrollText, ShieldCheck } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { LEGAL_CONTENT, type LegalDocumentId } from '@/lib/legal'
import { useTranslation } from '@/lib/i18n/use-translation'

interface LegalViewProps {
  doc: LegalDocumentId
}

export default function LegalView({ doc }: LegalViewProps) {
  const { t, language } = useTranslation()
  const document = LEGAL_CONTENT[language][doc]
  const isPrivacy = doc === 'privacy'

  const eyebrow = isPrivacy ? t('legalPage.privacyEyebrow') : t('legalPage.termsEyebrow')
  const title = isPrivacy ? t('legalPage.privacyTitle') : t('legalPage.termsTitle')
  const lead = isPrivacy ? t('legalPage.privacyLead') : t('legalPage.termsLead')
  const otherDoc = isPrivacy ? '/terms' : '/privacy'
  const otherLabel = isPrivacy ? t('legalPage.relatedTerms') : t('legalPage.relatedPrivacy')

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[960px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <Link
          href="/preferences"
          className="inline-flex items-center gap-1.5 rounded-md text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t('settings.backToSettings')}
        </Link>

        <PageHeader eyebrow={eyebrow} title={title} description={lead} className="mt-5">
          <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] text-muted-foreground">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {t('legalPage.effectiveLabel')}: {t('legalPage.effectiveDate')}
          </p>
        </PageHeader>

        <Notice className="mt-6 max-w-3xl" title={t('legalPage.draftTitle')}>
          {t('legalPage.draftBody')}
        </Notice>

        <div className="mt-10 grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <nav aria-label={t('legalPage.tocLabel')} className="hidden lg:block">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t('legalPage.tocLabel')}
              </p>
              <ol className="mt-3 space-y-1 border-l border-border">
                {document.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${doc}-${section.id}`}
                      className="-ml-px flex items-baseline gap-2 border-l border-transparent py-1.5 pl-3 text-[12.5px] leading-snug text-muted-foreground transition-colors hover:border-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-serif text-[11px] tabular-nums text-muted-foreground/70" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <details className="rounded-[14px] border border-border bg-surface px-4 py-3 lg:hidden">
              <summary className="cursor-pointer text-[13px] font-medium text-foreground">
                {t('legalPage.tocLabel')}
              </summary>
              <ol className="mt-3 space-y-1.5">
                {document.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${doc}-${section.id}`}
                      className="flex items-baseline gap-2 rounded-md py-1 text-[13px] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-serif text-[11px] tabular-nums text-muted-foreground/70" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          </aside>

          <article className="min-w-0">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={`${doc}-${section.id}`}
                aria-labelledby={`${doc}-${section.id}-heading`}
                className="scroll-mt-24 border-t border-border pb-8 pt-6 first:border-t-0 first:pt-0"
              >
                <h2
                  id={`${doc}-${section.id}-heading`}
                  className="text-balance font-serif text-[1.45rem] leading-tight text-foreground sm:text-[1.65rem]"
                >
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mt-3 max-w-[65ch] text-[15px] leading-[1.7] text-foreground/85"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 max-w-[65ch] space-y-2.5">
                    {section.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-foreground/85">
                        <span
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="mt-2 overflow-hidden rounded-[20px] bg-ink p-5 text-ink-foreground shadow-desk sm:p-6">
              <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                {isPrivacy ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-[hsl(var(--stage-investigate))]" aria-hidden="true" />
                ) : (
                  <ScrollText className="h-3.5 w-3.5 text-[hsl(var(--stage-challenge))]" aria-hidden="true" />
                )}
                {t('legalPage.contactTitle')}
              </p>
              <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-ink-muted">
                {t('legalPage.contactBody')}
              </p>
              <a
                href="https://github.com/CallmeKeefe/Avenra"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-md text-[13.5px] font-medium text-ink-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {t('legalPage.contactLink')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t('legalPage.relatedTitle')}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
                <li>
                  <Link
                    href={otherDoc}
                    className="inline-flex items-center gap-1.5 rounded-md font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {otherLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/preferences"
                    className="inline-flex items-center gap-1.5 rounded-md font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {t('legalPage.relatedSettings')}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </AppShell>
  )
}
