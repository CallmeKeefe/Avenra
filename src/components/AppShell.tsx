'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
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

const NAV_ITEMS = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard },
  { href: '/think', labelKey: 'navigation.think', icon: Brain },
  { href: '/investigate', labelKey: 'navigation.investigate', icon: Compass },
  { href: '/library', labelKey: 'navigation.library', icon: Library },
  { href: '/reflect', labelKey: 'navigation.reflect', icon: PenLine },
  { href: '/preferences', labelKey: 'navigation.preferences', icon: SlidersHorizontal },
] as const

function isNavActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/'
  if (href === '/think') return pathname === '/think' || pathname.startsWith('/workspace')
  return pathname === href || pathname.startsWith(`${href}/`)
}

function SidebarContent({
  pathname,
  onNavigate,
  showLogo = true,
}: {
  pathname: string
  onNavigate?: () => void
  showLogo?: boolean
}) {
  const { t } = useTranslation()

  return (
    <div className="flex h-full flex-col">
      {showLogo ? (
        <div>
          <Logo onNavigate={onNavigate} />
          <p className="mt-2 font-serif text-sm italic text-muted-foreground">{t('app.tagline')}</p>
        </div>
      ) : null}

      <Link
        href="/workspace/new"
        onClick={onNavigate}
        className={buttonStyles({
          variant: 'primary',
          size: 'md',
          className: showLogo ? 'mt-6 w-full' : 'w-full',
        })}
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {t('navigation.newInquiry')}
      </Link>

      <nav aria-label={t('navigation.label')} className="mt-7 flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item.href, pathname)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                active
                  ? 'bg-violet-tint font-medium text-accent-strong'
                  : 'text-foreground hover:bg-surface-muted'
              )}
            >
              <Icon
                className={cn(
                  'h-[18px] w-[18px] shrink-0',
                  active ? 'text-accent-strong' : 'text-muted-foreground'
                )}
                aria-hidden="true"
              />
              <span>{t(item.labelKey)}</span>
            </Link>
          )
        })}
      </nav>

      <div className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
        <p className="flex items-start gap-2">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t('navigation.footerNote')}</span>
        </p>
        <Link
          href="/about"
          onClick={onNavigate}
          className="mt-3 inline-flex rounded-md font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t('navigation.about')}
        </Link>
      </div>
    </div>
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

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-border bg-sidebar lg:block">
        <div className="h-full overflow-y-auto p-6">
          <SidebarContent pathname={pathname} />
        </div>
      </aside>

      <div className="flex min-h-screen flex-col lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-border bg-sidebar px-4 py-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t('navigation.openMenu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <Logo />
          <Link
            href="/workspace/new"
            aria-label={t('navigation.newInquiry')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-accent-foreground shadow-soft hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </Link>
        </header>

        <main id="main-content" className="min-w-0 flex-1">
          {children}
        </main>
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('navigation.label')}
        >
          <div className="scrim absolute inset-0" aria-hidden="true" onClick={() => setMobileOpen(false)} />
          <div
            id="mobile-navigation"
            className="absolute inset-y-0 left-0 flex w-[min(20rem,88vw)] flex-col overflow-y-auto border-r border-border bg-sidebar p-5 shadow-lift"
          >
            <div className="mb-4 flex items-center justify-between">
              <Logo onNavigate={() => setMobileOpen(false)} />
              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpen(false)}
                aria-label={t('navigation.closeMenu')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <SidebarContent
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              showLogo={false}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
