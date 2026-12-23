'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  Brain,
  Compass,
  Info,
  LayoutDashboard,
  Library,
  Menu,
  PenLine,
  Plus,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { Logo } from '@/components/Logo'
import { buttonStyles } from '@/components/Button'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

const PRIMARY_NAV = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard, index: '01' },
  { href: '/think', labelKey: 'navigation.think', icon: Brain, index: '02' },
  { href: '/investigate', labelKey: 'navigation.investigate', icon: Compass, index: '03' },
  { href: '/library', labelKey: 'navigation.library', icon: Library, index: '04' },
  { href: '/reflect', labelKey: 'navigation.reflect', icon: PenLine, index: '05' },
] as const

const UTILITY_NAV = [
  { href: '/preferences', labelKey: 'navigation.preferences', icon: SlidersHorizontal },
  { href: '/about', labelKey: 'navigation.about', icon: Info },
] as const

const MOBILE_TABS = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard },
  { href: '/think', labelKey: 'navigation.think', icon: Brain },
  { href: '/investigate', labelKey: 'navigation.investigate', icon: Compass },
  { href: '/library', labelKey: 'navigation.library', icon: Library },
] as const

function isNavActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/'
  if (href === '/think') return pathname === '/think' || pathname.startsWith('/workspace')
  return pathname === href || pathname.startsWith(`${href}/`)
}

function TabLedger({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <div className={cn('rounded-[16px] bg-ink p-4 text-ink-foreground', className)}>
      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--stage-challenge))]" aria-hidden="true" />
        {t('common.temporary')}
      </p>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{t('navigation.footerNote')}</p>
    </div>
  )
}

function DesktopSidebar({ pathname }: { pathname: string }) {
  const { t } = useTranslation()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17.5rem] border-r border-border bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-full flex-col overflow-y-auto px-6 py-7">
        <Logo />
        <p className="mt-2.5 font-serif text-[15px] italic leading-snug text-muted-foreground">
          {t('app.tagline')}
        </p>

        <Link
          href="/workspace/new"
          className={buttonStyles({ size: 'md', className: 'mt-7 w-full justify-between px-4' })}
        >
          <span className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('navigation.newInquiry')}
          </span>
          <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
        </Link>

        <nav aria-label={t('navigation.label')} className="mt-9 flex flex-1 flex-col">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/85">
            {t('navigation.index')}
          </p>
          <ul className="mt-3 space-y-0.5">
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item.href, pathname)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'group relative flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active
                        ? 'bg-violet-tint font-medium text-accent-strong'
                        : 'text-foreground/80 hover:bg-surface-muted hover:text-foreground'
                    )}
                  >
                    {active ? (
                      <span
                        className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span
                      className={cn(
                        'w-5 font-serif text-[13px] tabular-nums',
                        active ? 'text-accent' : 'text-muted-foreground/70 group-hover:text-muted-foreground'
                      )}
                        aria-hidden="true"
                    >
                      {item.index}
                    </span>
                    <span>{t(item.labelKey)}</span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 border-t border-border pt-4">
            <ul className="space-y-0.5">
              {UTILITY_NAV.map((item) => {
                const active = isNavActive(item.href, pathname)
                const Icon = item.icon
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-[10px] px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active
                          ? 'bg-violet-tint font-medium text-accent-strong'
                          : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {t(item.labelKey)}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        <TabLedger className="mt-8" />
      </div>
    </aside>
  )
}

function DrawerNav({
  pathname,
  onNavigate,
}: {
  pathname: string
  onNavigate: () => void
}) {
  const { t } = useTranslation()

  return (
    <nav aria-label={t('navigation.label')} className="mt-6 flex flex-1 flex-col overflow-y-auto">
      <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/85">
        {t('navigation.index')}
      </p>
      <ul className="mt-2.5 space-y-0.5">
        {PRIMARY_NAV.map((item) => {
          const active = isNavActive(item.href, pathname)
          const Icon = item.icon
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-[10px] px-3 py-3 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active
                    ? 'bg-violet-tint font-medium text-accent-strong'
                    : 'text-foreground/85 hover:bg-surface-muted'
                )}
              >
                <span
                  className={cn('w-5 font-serif text-[13px] tabular-nums', active ? 'text-accent' : 'text-muted-foreground/70')}
                  aria-hidden="true"
                >
                  {item.index}
                </span>
                <Icon
                  className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-accent-strong' : 'text-muted-foreground')}
                  aria-hidden="true"
                />
                <span>{t(item.labelKey)}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="mt-5 border-t border-border pt-4">
        <ul className="space-y-0.5">
          {UTILITY_NAV.map((item) => {
            const active = isNavActive(item.href, pathname)
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-[10px] px-3 py-3 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active
                      ? 'bg-violet-tint font-medium text-accent-strong'
                      : 'text-foreground/85 hover:bg-surface-muted'
                  )}
                >
                  <Icon
                    className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-accent-strong' : 'text-muted-foreground')}
                    aria-hidden="true"
                  />
                  {t(item.labelKey)}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <TabLedger className="mt-5" />
    </nav>
  )
}

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const { t } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [mobileOpen])

  const moreActive = ['/reflect', '/preferences', '/about'].some((href) => isNavActive(href, pathname))

  return (
    <div className="min-h-screen bg-background">
      <DesktopSidebar pathname={pathname} />

      <div className="flex min-h-screen flex-col lg:pl-[17.5rem]">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <Logo />
          <Link
            href="/workspace/new"
            aria-label={t('navigation.newInquiry')}
            className={buttonStyles({ size: 'icon-sm', className: 'rounded-[10px]' })}
          >
            <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
          </Link>
        </header>

        <main id="main-content" className="min-w-0 flex-1 pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
          {children}
        </main>
      </div>

      <nav
        aria-label={t('navigation.label')}
        className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-border bg-sidebar/95 backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_TABS.map((item) => {
            const active = isNavActive(item.href, pathname)
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className="relative flex h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  {active ? (
                    <span
                      className="absolute inset-x-0 top-0 mx-auto h-[3px] w-9 rounded-b-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                  <Icon
                    className={cn('h-5 w-5', active ? 'text-accent-strong' : 'text-muted-foreground')}
                    aria-hidden="true"
                  />
                  <span className={active ? 'text-accent-strong' : 'text-muted-foreground'}>
                    {t(item.labelKey)}
                  </span>
                </Link>
              </li>
            )
          })}
          <li>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="relative flex h-[58px] w-full flex-col items-center justify-center gap-1 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              {moreActive ? (
                <span
                  className="absolute inset-x-0 top-0 mx-auto h-[3px] w-9 rounded-b-full bg-accent"
                  aria-hidden="true"
                />
              ) : null}
              <Menu
                className={cn('h-5 w-5', moreActive ? 'text-accent-strong' : 'text-muted-foreground')}
                aria-hidden="true"
              />
              <span className={moreActive ? 'text-accent-strong' : 'text-muted-foreground'}>
                {t('navigation.more')}
              </span>
            </button>
          </li>
        </ul>
      </nav>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('navigation.label')}
        >
          <div className="scrim absolute inset-0 backdrop-blur-[2px]" aria-hidden="true" onClick={() => setMobileOpen(false)} />
          <div
            id="mobile-navigation"
            className="fade-in absolute inset-y-0 left-0 flex w-[min(19rem,88vw)] flex-col overflow-hidden border-r border-border bg-sidebar px-5 pb-5 pt-4 shadow-lift"
          >
            <div className="flex items-center justify-between gap-3">
              <Logo onNavigate={() => setMobileOpen(false)} />
              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpen(false)}
                aria-label={t('navigation.closeMenu')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-border bg-surface text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/workspace/new"
              onClick={() => setMobileOpen(false)}
              className={buttonStyles({ size: 'md', className: 'mt-5 w-full justify-between px-4' })}
            >
              <span className="inline-flex items-center gap-2">
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('navigation.newInquiry')}
              </span>
              <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
            </Link>

            <DrawerNav pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  )
}
