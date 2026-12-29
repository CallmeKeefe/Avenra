'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, GitBranch, LoaderCircle, Search, ShieldCheck } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { fetchPublicGitHubRepository, GitHubConnectorError, type PublicGitHubRepository } from '@/lib/github-public'
import { useTranslation } from '@/lib/i18n/use-translation'
import { getAvenraPlugin } from '@/lib/plugins'

export default function GitHubConnectorView() {
  const { language } = useTranslation()
  const plugin = getAvenraPlugin('public-repository-study')
  const id = language === 'id'
  const [input, setInput] = useState('')
  const [repository, setRepository] = useState<PublicGitHubRepository | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const copy = id
    ? {
        eyebrow: 'Konektor publik',
        title: 'Pelajari repositori GitHub.',
        lead: 'Ambil metadata dan README dari satu repositori publik untuk dipelajari. Konektor ini hanya-baca dan tidak memerlukan akun atau token.',
        privacy: 'Avenra hanya meminta metadata dan README repositori publik melalui API resmi GitHub. Tidak ada akses ke repositori privat, akun, issue privat, atau data lain.',
        input: 'URL repositori atau owner/repository',
        placeholder: 'CallmeKeefe/Avenra',
        load: 'Ambil repositori',
        loading: 'Memuat…',
        details: 'Ringkasan repositori',
        language: 'Bahasa utama',
        branch: 'Branch utama',
        stars: 'Bintang publik',
        readme: 'Pratinjau README',
        noReadme: 'Repositori ini tidak menyediakan README melalui API.',
        back: 'Kembali ke hub konektor',
        publicOnly: 'Hanya repositori publik',
        error: 'Tidak dapat memuat repositori',
        note: 'README ditampilkan sebagai teks biasa. Avenra tidak menjalankan kode, merender HTML, atau menganggap isi repositori sebagai instruksi tepercaya.',
      }
    : {
        eyebrow: 'Public connector',
        title: 'Study a GitHub repository.',
        lead: 'Retrieve metadata and the README from one public repository for learning. This connector is read-only and requires no account or token.',
        privacy: 'Avenra requests only public repository metadata and its README through GitHub’s official API. It cannot access private repositories, accounts, private issues, or other data.',
        input: 'Repository URL or owner/repository',
        placeholder: 'CallmeKeefe/Avenra',
        load: 'Fetch repository',
        loading: 'Loading…',
        details: 'Repository overview',
        language: 'Primary language',
        branch: 'Default branch',
        stars: 'Public stars',
        readme: 'README preview',
        noReadme: 'This repository does not expose a README through the API.',
        back: 'Back to connector hub',
        publicOnly: 'Public repositories only',
        error: 'Could not load repository',
        note: 'The README is displayed as plain text. Avenra does not execute code, render HTML, or treat repository content as trusted instructions.',
      }

  const load = async () => {
    setLoading(true)
    setError('')
    setRepository(null)
    try {
      const result = await fetchPublicGitHubRepository(input)
      setRepository(result)
    } catch (cause) {
      setError(cause instanceof GitHubConnectorError || cause instanceof Error ? cause.message : copy.error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1040px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead}>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="sand" size="sm">{copy.publicOnly}</Badge>
            <Badge variant="outline" size="sm">{plugin?.name ?? (id ? 'Fitur bawaan' : 'Built-in feature')}</Badge>
            <Badge variant="outline" size="sm">{id ? 'Pratinjau · API langsung belum diverifikasi' : 'Preview · live API unverified'}</Badge>
          </div>
        </PageHeader>

        <div className="mt-6 max-w-3xl">
          <Notice tone="privacy" icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}>{copy.privacy}</Notice>
        </div>

        <section className="mt-8 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="github-connector-heading">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted text-foreground">
              <GitBranch className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="github-connector-heading" className="font-serif text-[1.5rem] text-foreground">{copy.input}</h2>
          </div>
          <form
            className="mt-5 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault()
              if (!loading && input.trim()) void load()
            }}
          >
            <label htmlFor="github-public-repository" className="sr-only">{copy.input}</label>
            <input
              id="github-public-repository"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={copy.placeholder}
              autoComplete="off"
              spellCheck={false}
              className="h-11 min-w-0 flex-1 rounded-[10px] border border-border bg-background px-3 text-[13px] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-accent-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              {loading ? copy.loading : copy.load}
            </button>
          </form>

          {error ? <p className="mt-4 rounded-[10px] border border-amber-500/40 bg-amber-500/5 px-3 py-2 text-[12.5px] text-foreground" role="alert">{copy.error}: {error}</p> : null}
        </section>

        {repository ? (
          <section className="mt-7 rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-7" aria-labelledby="github-result-heading">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent-strong">{copy.details}</p>
                <h2 id="github-result-heading" className="mt-2 break-words font-serif text-[1.7rem] text-foreground">{repository.fullName}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{repository.description || (id ? 'Tidak ada deskripsi.' : 'No description provided.')}</p>
              </div>
              <a href={repository.htmlUrl} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-9 shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-accent-strong underline underline-offset-4">
                {id ? 'Buka di GitHub' : 'Open on GitHub'}<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-border py-4 sm:grid-cols-3">
              <div><dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{copy.language}</dt><dd className="mt-1 text-[13px] text-foreground">{repository.primaryLanguage || '—'}</dd></div>
              <div><dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{copy.branch}</dt><dd className="mt-1 break-all text-[13px] text-foreground">{repository.defaultBranch}</dd></div>
              <div><dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{copy.stars}</dt><dd className="mt-1 text-[13px] text-foreground">{repository.stars.toLocaleString(id ? 'id-ID' : 'en-US')}</dd></div>
            </dl>
            <div className="mt-5">
              <h3 className="font-serif text-[1.35rem] text-foreground">{copy.readme}</h3>
              {repository.readme ? (
                <>
                  <pre className="mt-3 max-h-[620px] overflow-auto whitespace-pre-wrap break-words rounded-[12px] border border-border bg-background p-4 text-[12px] leading-relaxed text-foreground">{repository.readme}</pre>
                  {repository.readmeUrl ? <a href={repository.readmeUrl} target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-accent-strong underline underline-offset-4">{id ? 'Buka README asli' : 'Open original README'}<ExternalLink className="h-3 w-3" /></a> : null}
                </>
              ) : <p className="mt-3 text-[13px] text-muted-foreground">{copy.noReadme}</p>}
            </div>
            <p className="mt-5 rounded-[10px] bg-surface-muted px-3.5 py-3 text-[11.5px] leading-relaxed text-muted-foreground">{copy.note}</p>
          </section>
        ) : null}

        <div className="mt-8 border-t border-border pt-6">
          <Link href="/connectors" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-medium text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />{copy.back}
          </Link>
        </div>
      </div>
    </AppShell>
  )
}
