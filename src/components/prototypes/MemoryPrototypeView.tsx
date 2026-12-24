import Link from 'next/link'
import { ArrowUpRight, Database, ShieldCheck } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { MEMORY_LAYERS } from '@/lib/memory-prototype'

export default function MemoryPrototypeView() {
  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-14 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-20 lg:pt-12">
        <PageHeader
          eyebrow="Architecture preview"
          title="Personal memory"
          description="A proposed way for learners to inspect and control information they may want Avenra to remember in a future version."
        >
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="sand" size="sm">Prototype only</Badge>
            <Badge variant="neutral" size="sm">No data stored</Badge>
          </div>
        </PageHeader>

        <Notice tone="warning" className="mt-6 max-w-3xl" icon={<Database className="h-4 w-4" />}>
          This is an architecture preview, not a working memory service. Avenra V1 does not create accounts, save personal memories, or send memory records to Companion. The examples below are illustrative only.
        </Notice>

        <section className="mt-9" aria-labelledby="memory-layers-heading">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-accent-strong" aria-hidden="true" />
            <h2 id="memory-layers-heading" className="font-serif text-[1.55rem] text-foreground">Proposed memory layers</h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {MEMORY_LAYERS.map((layer) => (
              <article key={layer.id} className="rounded-[18px] border border-border bg-surface p-5 shadow-paper">
                <h3 className="font-serif text-[1.2rem] capitalize text-foreground">{layer.id}</h3>
                <p className="mt-3 text-[13.5px] leading-relaxed text-foreground/85">{layer.example}</p>
                <dl className="mt-4 grid gap-3 border-t border-border pt-3 text-[12px]">
                  <div><dt className="font-semibold text-muted-foreground">Proposed retention</dt><dd className="mt-1 text-foreground/80">{layer.retention}</dd></div>
                  <div><dt className="font-semibold text-muted-foreground">Proposed permission</dt><dd className="mt-1 text-foreground/80">{layer.permission}</dd></div>
                </dl>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Not implemented</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/companion" className="inline-flex min-h-10 items-center justify-center rounded-[12px] bg-ink px-4 py-2.5 text-[13px] font-medium text-ink-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open Companion</Link>
          <Link href="/preferences" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-[12px] border border-border bg-surface px-4 py-2.5 text-[13px] font-medium text-foreground transition hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Review preferences <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
