'use client'

import Link from 'next/link'
import { ArrowLeft, ExternalLink, FlaskConical, PlugZap, ShieldCheck } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { buttonStyles } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import {
  CONNECTORS,
  CONNECTOR_CAPABILITIES,
  CONNECTOR_CATEGORY_ORDER,
  type Connector,
} from '@/lib/connectors'
import { useFeatureText } from '@/lib/i18n/use-translation'

function statusVariant(status: Connector['status']): 'violet' | 'outline' | 'neutral' {
  if (status === 'available') return 'violet'
  if (status === 'preview') return 'outline'
  if (status === 'planned') return 'outline'
  return 'neutral'
}

export default function ConnectorsPrototypeView() {
  const { copy: text } = useFeatureText()
  const copy = text.connectorsPrototype

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1120px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="sand" size="sm">
              {text.common.prototypeBadge}
            </Badge>
          </div>
        </PageHeader>

        <div className="mt-6 max-w-3xl space-y-3">
          <Notice tone="warning" icon={<FlaskConical className="h-4 w-4" />}>
            {copy.notice}
          </Notice>
          <Notice tone="privacy" icon={<ShieldCheck className="h-4 w-4" />}>
            {copy.dataMinimisation}
          </Notice>
        </div>

        <section className="mt-6 max-w-3xl rounded-[16px] border border-accent/30 bg-violet-tint/40 p-4 sm:p-5" aria-labelledby="local-ai-connector-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="local-ai-connector-heading" className="font-serif text-[1.35rem] text-foreground">Local model runtimes</h2>
              <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-muted-foreground">
                Connect to an Ollama or LM Studio server on this device and run a real text-inference check. No cloud fallback.
              </p>
            </div>
            <Link href="/models/local" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              Open local AI setup
              <PlugZap className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-4 max-w-3xl rounded-[16px] border border-border bg-surface p-4 sm:p-5" aria-labelledby="github-public-connector-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="github-public-connector-heading" className="font-serif text-[1.35rem] text-foreground">Public GitHub repository</h2>
              <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-muted-foreground">
                Read metadata and README content from one public repository. No OAuth, token, or private-repository access.
              </p>
            </div>
            <Link href="/connectors/github" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              Open GitHub connector
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="mt-9 flex flex-wrap gap-2" aria-hidden="true">
          {CONNECTOR_CAPABILITIES.map((capability) => (
            <Badge key={capability} variant="outline" size="sm">
              {copy.capabilities[capability]}
            </Badge>
          ))}
        </div>

        <div className="mt-9 space-y-10">
          {CONNECTOR_CATEGORY_ORDER.map((category) => {
            const items = CONNECTORS.filter((connector) => connector.category === category)
            if (items.length === 0) return null
            return (
              <section key={category} aria-labelledby={`connectors-${category}`}>
                <h2 id={`connectors-${category}`} className="font-serif text-[1.75rem] leading-tight text-foreground">
                  {copy.categories[category]}
                </h2>
                <ul className="mt-4 grid gap-4 md:grid-cols-2">
                  {items.map((connector) => (
                    <li key={connector.id}>
                      <article className="flex h-full flex-col rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={statusVariant(connector.status)} size="sm">
                            {copy.status[connector.status]}
                          </Badge>
                          <span className="text-[12px] text-muted-foreground">
                            {copy.method}: {copy.methods[connector.method]}
                          </span>
                        </div>
                        <h3 className="mt-3 font-serif text-[1.45rem] leading-snug text-foreground">{connector.name}</h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{connector.summary}</p>

                        <div className="mt-4">
                          <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            {copy.capabilitiesTitle}
                          </h4>
                          {connector.capabilities.length > 0 ? (
                            <ul className="mt-2 flex flex-wrap gap-1.5">
                              {connector.capabilities.map((capability) => (
                                <li
                                  key={capability}
                                  className="inline-flex items-center rounded-full border border-accent/40 bg-violet-tint px-2.5 py-0.5 text-[11.5px] font-medium text-accent-strong"
                                >
                                  {copy.capabilities[capability]}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">{copy.noCapabilities}</p>
                          )}
                        </div>

                        <dl className="mt-4 space-y-3 border-t border-border pt-4 text-[12.5px] leading-relaxed">
                          <div>
                            <dt className="font-semibold text-foreground/85">{copy.method}</dt>
                            <dd className="text-muted-foreground">{copy.methods[connector.method]}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-foreground/85">{copy.permissions}</dt>
                            <dd className="text-muted-foreground">{connector.permissions}</dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-foreground/85">{copy.dataTypes}</dt>
                            <dd className="text-muted-foreground">
                              {connector.dataTypes.length > 0 ? connector.dataTypes.join(', ') : '—'}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-foreground/85">{copy.limitations}</dt>
                            <dd>
                              <ul className="mt-1 space-y-1.5">
                                {connector.limitations.map((limit) => (
                                  <li key={limit} className="flex gap-2 text-muted-foreground">
                                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden="true" />
                                    <span>{limit}</span>
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <dt className="font-semibold text-foreground/85">{copy.lastImport}</dt>
                            <dd className="text-muted-foreground">{copy.never}</dd>
                          </div>
                        </dl>

                        <div className="mt-4 flex flex-1 flex-col justify-end gap-3 border-t border-border pt-4">
                          {connector.status === 'available' ? (
                            <>
                              <p className="flex items-center gap-2 text-[12px] text-muted-foreground">
                                <PlugZap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {copy.availableActionNote}
                              </p>
                              <div className="flex flex-wrap items-center gap-3">
                                <Link
                                  href={connector.id === 'github-public' ? '/connectors/github' : '/models/local'}
                                  className={buttonStyles({ variant: 'secondary', size: 'sm' })}
                                >
                                  {copy.openAvailable}
                                </Link>
                                {connector.docUrl ? (
                                  <a href={connector.docUrl} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1 rounded-sm text-[12.5px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                    {copy.docs}<ExternalLink className="h-3 w-3" aria-hidden="true" />
                                  </a>
                                ) : null}
                              </div>
                            </>
                          ) : (
                            <>
                              <p className="flex items-center gap-2 text-[12px] text-muted-foreground">
                                <PlugZap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                {copy.notConnected}
                              </p>
                              <div className="flex flex-wrap items-center gap-3">
                                <button type="button" disabled className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                                  {copy.connectDisabled}
                                </button>
                                {connector.docUrl ? (
                              <a
                                href={connector.docUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="inline-flex items-center gap-1 rounded-sm text-[12.5px] font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {copy.docs}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                                ) : null}
                              </div>
                            </>
                          )}
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>

        <section className="mt-12 max-w-3xl" aria-labelledby="connectors-flow-heading">
          <h2 id="connectors-flow-heading" className="font-serif text-[1.7rem] leading-tight text-foreground">
            {copy.flowTitle}
          </h2>
          <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {copy.flowSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 rounded-[12px] border border-border bg-surface p-3.5 text-[13px] leading-relaxed text-foreground/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-tint font-serif text-[12px] text-accent-strong" aria-hidden="true">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[12.5px] text-muted-foreground">{copy.docsNote}</p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link href="/dashboard" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {text.dashboard.eyebrow}
          </Link>
          <Link href="/memory" className={buttonStyles({ variant: 'quiet', size: 'sm' })}>
            {text.memoryPrototype.eyebrow}
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
