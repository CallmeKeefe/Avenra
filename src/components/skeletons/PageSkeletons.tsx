'use client'

import { Skeleton, SkeletonPills, SkeletonText } from '@/components/Skeleton'
import AppShell from '@/components/AppShell'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const CONTAINER = 'mx-auto w-full px-4 pb-10 pt-6 sm:px-7 sm:pt-9 lg:px-12 lg:pb-16 lg:pt-12'

function HeaderBlock({ wide = true }: { wide?: boolean }) {
  return (
    <div aria-hidden="true" className={cn(wide ? 'max-w-2xl' : 'max-w-xl')}>
      <Skeleton className="h-3 w-32 rounded-full" />
      <Skeleton className="mt-4 h-10 w-full max-w-lg rounded-[12px]" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />
    </div>
  )
}

function Status({ label }: { label: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  )
}

export function DashboardLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.dashboard')} />
      <div className={cn(CONTAINER, 'max-w-[1180px]')}>
        <div className="grid gap-9 lg:grid-cols-2 lg:items-center">
          <HeaderBlock />
          <Skeleton className="h-[260px] rounded-[26px]" />
        </div>
        <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 7 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-[14px]" />
          ))}
        </div>
        <div className="mt-16 space-y-3">
          <Skeleton className="h-5 w-48 rounded-full" />
          <Skeleton className="h-16 w-full rounded-[16px]" />
          <Skeleton className="h-16 w-full rounded-[16px]" />
        </div>
      </div>
    </AppShell>
  )
}

export function LibraryLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.library')} />
      <div className={cn(CONTAINER, 'max-w-[1120px]')}>
        <HeaderBlock />
        <div aria-hidden="true" className="mt-8 flex flex-col gap-4 lg:flex-row lg:justify-between">
          <Skeleton className="h-11 w-full lg:max-w-sm rounded-[10px]" />
          <SkeletonPills count={5} />
        </div>
        <div aria-hidden="true" className="mt-6 overflow-hidden rounded-[20px] border border-border bg-surface">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className={cn('px-5 py-5 sm:px-6', row > 0 && 'border-t border-border')}>
              <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-3.5 w-40 rounded-full" />
              </div>
              <Skeleton className="mt-3 h-5 w-3/4 max-w-md" />
              <Skeleton className="mt-2 h-3.5 w-full max-w-lg" />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export function CompanionLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.companion')} />
      <div className={cn(CONTAINER, 'max-w-[1240px]')}>
        <HeaderBlock />
        <Skeleton aria-hidden="true" className="mt-6 h-16 w-full max-w-4xl rounded-[14px]" />
        <div aria-hidden="true" className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="overflow-hidden rounded-[22px] border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="space-y-2">
                <Skeleton className="h-3 w-20 rounded-full" />
                <Skeleton className="h-5 w-44" />
              </div>
              <SkeletonPills count={2} />
            </div>
            <div className="space-y-4 px-6 py-6">
              <Skeleton className="ml-auto h-16 w-2/3 rounded-[18px]" />
              <div className="flex gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-20 flex-1 rounded-[18px]" />
              </div>
            </div>
            <div className="space-y-3 border-t border-border px-6 py-4">
              <Skeleton className="h-24 w-full rounded-[10px]" />
              <div className="flex justify-between">
                <SkeletonPills count={2} />
                <Skeleton className="h-11 w-32 rounded-[10px]" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-3 rounded-[20px] border border-border bg-surface p-5">
              <Skeleton className="h-5 w-40" />
              <SkeletonText lines={2} />
              <Skeleton className="h-11 w-full rounded-[10px]" />
              {Array.from({ length: 5 }).map((_, index) => (
                <Skeleton key={index} className="h-5 w-full rounded-full" />
              ))}
            </div>
            <div className="space-y-3 rounded-[20px] border border-border bg-surface p-5">
              <Skeleton className="h-5 w-28" />
              <SkeletonText lines={2} />
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export function LiveLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.live')} />
      <div className={cn(CONTAINER, 'max-w-[1180px]')}>
        <HeaderBlock />
        <Skeleton aria-hidden="true" className="mt-8 h-52 w-full rounded-[24px]" />
        <div aria-hidden="true" className="mt-8 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-3 rounded-[18px] border border-border bg-surface p-5">
              <div className="flex items-center justify-between">
                <Skeleton className="h-9 w-9 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
              <Skeleton className="h-5 w-28" />
              <SkeletonText lines={2} />
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-3 rounded-[20px] border border-border bg-surface p-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-28 w-full rounded-[16px]" />
          </div>
          <div className="space-y-3 rounded-[20px] border border-border bg-surface p-5">
            <Skeleton className="h-6 w-32" />
            <SkeletonText lines={3} />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export function ModelsLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.models')} />
      <div className={cn(CONTAINER, 'max-w-[1120px]')}>
        <HeaderBlock />
        <div aria-hidden="true" className="mt-8 overflow-hidden rounded-[20px] border border-border bg-surface">
          <div className="space-y-2 p-6">
            <Skeleton className="h-6 w-64" />
            <Skeleton className="h-4 w-full max-w-xl" />
          </div>
          <div className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-2 border-border p-5 lg:border-l lg:first:border-l-0">
                <Skeleton className="h-3 w-24 rounded-full" />
                <Skeleton className="h-5 w-32" />
              </div>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="mt-10 flex flex-col gap-4 lg:flex-row lg:justify-between">
          <Skeleton className="h-11 w-full lg:max-w-md rounded-[10px]" />
          <SkeletonPills count={6} />
        </div>
        <div aria-hidden="true" className="mt-6 overflow-hidden rounded-[20px] border border-border bg-surface">
          {[0, 1, 2, 3, 4].map((row) => (
            <div key={row} className={cn('flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-6', row > 0 && 'border-t border-border')}>
              <div className="w-full space-y-2 sm:w-2/3">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-3.5 w-full" />
                <SkeletonPills count={3} />
              </div>
              <Skeleton className="h-10 w-36 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export function SettingsLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.settings')} />
      <div className={cn(CONTAINER, 'max-w-[1080px]')}>
        <HeaderBlock />
        <div aria-hidden="true" className="mt-7">
          <SkeletonPills count={6} />
        </div>
        <div aria-hidden="true" className="mt-6 space-y-5 rounded-[20px] border border-border bg-surface p-6 sm:p-7">
          <Skeleton className="h-7 w-52" />
          <SkeletonText lines={2} />
          <div className="grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-[14px]" />
            ))}
          </div>
          <Skeleton className="h-40 w-full rounded-[16px]" />
        </div>
      </div>
    </AppShell>
  )
}

export function StandardLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.library')} />
      <div className={cn(CONTAINER, 'max-w-[1080px]')}>
        <HeaderBlock />
        <div aria-hidden="true" className="mt-9 grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-40 rounded-[18px]" />
          ))}
        </div>
      </div>
    </AppShell>
  )
}

export function WorkspaceLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.workspace')} />
      <div className={cn(CONTAINER, 'max-w-[1080px]')}>
        <HeaderBlock />
        <div aria-hidden="true" className="mt-6 border-y border-border py-5">
          <SkeletonPills count={7} />
        </div>
        <div className="mt-8 space-y-4">
          <Skeleton aria-hidden="true" className="h-8 w-2/3 max-w-md" />
          <SkeletonText lines={2} />
          <Skeleton aria-hidden="true" className="h-40 w-full rounded-[16px]" />
          <div className="flex justify-between pt-2">
            <Skeleton aria-hidden="true" className="h-11 w-28 rounded-[10px]" />
            <Skeleton aria-hidden="true" className="h-11 w-36 rounded-[10px]" />
          </div>
        </div>
      </div>
    </AppShell>
  )
}

export function LegalLoading() {
  const { t } = useTranslation()
  return (
    <AppShell>
      <Status label={t('skeletons.legal')} />
      <div className={cn(CONTAINER, 'max-w-[960px]')}>
        <HeaderBlock />
        <Skeleton aria-hidden="true" className="mt-6 h-16 max-w-3xl rounded-[14px]" />
        <div aria-hidden="true" className="mt-10 grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)]">
          <div className="hidden space-y-2 lg:block">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-full rounded-full" />
            ))}
          </div>
          <div className="space-y-8">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="h-7 w-56" />
                <SkeletonText lines={3} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
