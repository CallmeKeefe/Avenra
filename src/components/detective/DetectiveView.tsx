'use client'

import { useCallback, useEffect, useState } from 'react'
import { ArrowRight, BookOpen, CircleCheck, Files, MousePointerClick, Search, ShieldCheck, Sparkles } from 'lucide-react'
import AppShell from '@/components/AppShell'
import { Badge } from '@/components/Badge'
import { Button } from '@/components/Button'
import { Notice } from '@/components/Notice'
import { PageHeader } from '@/components/PageHeader'
import { Tabs, type TabItem } from '@/components/Tabs'
import { TemporaryNotice } from '@/components/TemporaryNotice'
import { ClaimWorkbench } from '@/components/detective/ClaimWorkbench'
import { DetectiveCaseFile } from '@/components/detective/DetectiveCaseFile'
import { PracticeLab, SyntheticMediaGuide, TechniqueLibrary } from '@/components/detective/DetectiveGuides'
import { getAllSessionsDetailed } from '@/lib/db'
import { useFeatureText } from '@/lib/i18n/use-translation'
import { DETECTIVE_CASES, type DetectiveCase } from '@/lib/media-detective'
import type { LearningSession } from '@/types/session'

type TabId = 'cases' | 'workbench' | 'techniques' | 'synthetic' | 'practice'

export default function DetectiveView() {
  const { copy: text, language } = useFeatureText()
  const copy = text.detective
  const [tab, setTab] = useState<TabId>('cases')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [sessions, setSessions] = useState<LearningSession[]>([])

  const loadSessions = useCallback(async () => {
    try {
      const all = await getAllSessionsDetailed()
      setSessions(all.filter((session) => session.origin === 'media-detective'))
    } catch (error) {
      console.error('[v0] Failed to load Media Detective sessions:', error)
    }
  }, [])

  useEffect(() => {
    void loadSessions()
  }, [loadSessions])

  const tabs: TabItem[] = [
    { id: 'cases', label: copy.tabs.cases, icon: Files },
    { id: 'workbench', label: copy.tabs.workbench, icon: Search },
    { id: 'techniques', label: copy.tabs.techniques, icon: ShieldCheck },
    { id: 'synthetic', label: copy.tabs.synthetic, icon: Sparkles },
    { id: 'practice', label: copy.tabs.practice, icon: MousePointerClick },
  ]

  const selectedCase: DetectiveCase | undefined = selectedId
    ? DETECTIVE_CASES.find((item) => item.id === selectedId)
    : undefined

  const existingFor = (caseId: string) =>
    sessions.find((session) => session.origin === 'media-detective' && session.caseId === caseId)?.id

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-[1180px] px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} description={copy.lead} />

        <div className="mt-7 max-w-4xl space-y-3">
          <Notice tone="privacy" icon={<BookOpen className="h-4 w-4" />}>
            {copy.honesty}
          </Notice>
          {language === 'id' ? <Notice>{text.common.contentLanguageNote}</Notice> : null}
        </div>

        <Tabs
          items={tabs}
          value={tab}
          onChange={(id) => setTab(id as TabId)}
          idBase="detective-tabs"
          label={copy.eyebrow}
          className="mt-8"
        />

        <div
          id={`detective-tabs-panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`detective-tabs-tab-${tab}`}
          className="mt-8"
        >
          {tab === 'cases' ? (
            selectedCase ? (
              <DetectiveCaseFile
                key={selectedCase.id}
                caseItem={selectedCase}
                copy={copy}
                difficultyLabel={text.difficulty[selectedCase.difficulty]}
                existingSessionId={existingFor(selectedCase.id)}
                onBack={() => setSelectedId(null)}
                onSaved={() => void loadSessions()}
              />
            ) : (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-[1.9rem] leading-tight text-foreground sm:text-[2.2rem]">
                      {copy.caseListTitle}
                    </h2>
                    <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{copy.caseListHelp}</p>
                  </div>
                  <TemporaryNotice compact className="max-w-xs" />
                </div>

                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {DETECTIVE_CASES.map((caseItem) => {
                    const recorded = Boolean(existingFor(caseItem.id))
                    return (
                      <li key={caseItem.id} className="flex">
                        <article className="flex w-full flex-col rounded-[20px] border border-border bg-surface p-5 shadow-paper sm:p-6">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="violet" size="sm">
                              {copy.caseLabel.replace('{number}', String(caseItem.number))}
                            </Badge>
                            <Badge variant="outline" size="sm">
                              {text.difficulty[caseItem.difficulty]}
                            </Badge>
                            {recorded ? (
                              <Badge variant="teal" size="sm" icon={<CircleCheck className="h-3 w-3" />}>
                                {copy.recorded}
                              </Badge>
                            ) : null}
                          </div>
                          <h3 className="mt-3 text-balance font-serif text-[1.55rem] leading-[1.12] text-foreground">
                            {caseItem.title}
                          </h3>
                          <p className="mt-1 font-serif text-[1.05rem] italic text-muted-foreground">{caseItem.subtitle}</p>
                          <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{caseItem.premise}</p>
                          <p className="mt-4 border-t border-border pt-3 text-[12.5px] leading-relaxed text-foreground/80">
                            <span className="font-semibold">{copy.focalClaim}:</span> “{caseItem.focalClaim}”
                          </p>
                          <div className="mt-4">
                            <Button
                              type="button"
                              size="sm"
                              onClick={() => {
                                setSelectedId(caseItem.id)
                                window.scrollTo({ top: 0, behavior: 'smooth' })
                              }}
                            >
                              {copy.openCase}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Button>
                          </div>
                        </article>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          ) : null}

          {tab === 'workbench' ? <ClaimWorkbench copy={copy} onSaved={() => void loadSessions()} /> : null}
          {tab === 'techniques' ? <TechniqueLibrary copy={copy} /> : null}
          {tab === 'synthetic' ? <SyntheticMediaGuide copy={copy} /> : null}
          {tab === 'practice' ? <PracticeLab copy={copy} /> : null}
        </div>

        <p className="mt-10 border-t border-border pt-4 text-[12.5px] text-muted-foreground">{copy.temporaryHistory}</p>
      </div>
    </AppShell>
  )
}
