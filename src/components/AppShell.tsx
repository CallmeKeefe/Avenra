'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  Boxes,
  Brain,
  Compass,
  Database,
  FileText,
  FlaskConical,
  Info,
  LayoutDashboard,
  Library,
  Menu,
  MessagesSquare,
  Monitor,
  Moon,
  PenLine,
  PlugZap,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Logo } from '@/components/Logo'
import { buttonStyles } from '@/components/Button'
import { CommandMenu } from '@/components/CommandMenu'
import { VoiceControls } from '@/components/VoiceControls'
import { usePreferences, type ThemeChoice } from '@/lib/preferences'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  labelKey: string
  icon: LucideIcon
  index?: string
  descriptionKey?: string
}

const LEARN_NAV: NavItem[] = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard, index: '01' },
  { href: '/think', labelKey: 'navigation.think', icon: Brain, index: '02' },
  { href: '/arena', labelKey: 'navigation.arena', icon: Sparkles, index: '03' },
  { href: '/detective', labelKey: 'navigation.detective', icon: FlaskConical, index: '04' },
  { href: '/investigate', labelKey: 'navigation.investigate', icon: Compass, index: '05' },
  { href: '/reflect', labelKey: 'navigation.reflect', icon: PenLine, index: '06' },
]

const ASSIST_NAV: NavItem[] = [
  { href: '/companion', labelKey: 'navigation.companion', icon: MessagesSquare },
  { href: '/live', labelKey: 'navigation.live', icon: AudioLines },
]

const EXPLORE_NAV: NavItem[] = [
  { href: '/models', labelKey: 'navigation.models', icon: Boxes, descriptionKey: 'models.lead' },
  { href: '/library', labelKey: 'navigation.library', icon: Library },
]

const PERSONAL_NAV: NavItem[] = [
  { href: '/dashboard', labelKey: 'navigation.dashboard', icon: LayoutDashboard },
  { href: '/personalise', labelKey: 'navigation.personalise', icon: SlidersHorizontal },
  { href: '/memory', labelKey: 'navigation.memory', icon: Database },
  { href: '/connectors', labelKey: 'navigation.connectors', icon: PlugZap },
]

const UTILITY_NAV: NavItem[] = [
  { href: '/preferences', labelKey: 'navigation.preferences', icon: SlidersHorizontal },
  { href: '/account', labelKey: 'navigation.account', icon: UserRound },
  { href: '/about', labelKey: 'navigation.about', icon: Info },
]

const LEGAL_NAV: NavItem[] = [
  { href: '/privacy', labelKey: 'navigation.privacy', icon: ShieldCheck },
  { href: '/terms', labelKey: 'navigation.terms', icon: FileText },
]

const MOBILE_TABS: NavItem[] = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard },
  { href: '/think', labelKey: 'navigation.think', icon: Brain },
  { href: '/companion', labelKey: 'navigation.companion', icon: MessagesSquare },
  { href: '/library', labelKey: 'navigation.library', icon: Library },
]

const MORE_PATHS = [
  '/arena',
  '/detective',
  '/investigate',
  '/reflect',
  '/live',
  '/models',
  '/dashboard',
  '/personalise',
  '/memory',
  '/connectors',
  '/account',
  '/preferences',
  '/about',
  '/privacy',
  '/terms',
]

function isNavActive(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/'
  if (href === '/think') return pathname === '/think' || pathname.startsWith('/workspace')
  return pathname === href || pathname.startsWith(`${href}/`)
}

const THEME_ICONS: { value: ThemeChoice; icon: LucideIcon; labelKey: string }[] = [
  { value: 'system', icon: Monitor, labelKey: 'navigation.themeSystem' },
  { value: 'light', icon: Sun, labelKey: 'navigation.themeLight' },
  { value: 'dark', icon: Moon, labelKey: 'navigation.themeDark' },
]

function ThemeQuickToggle({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { theme, setTheme } = usePreferences()

  return (
    <div
      role="group"
      aria-label={t('navigation.themeGroupLabel')}
      className={cn('inline-flex items-center gap-0.5 rounded-full border border-border bg-surface p-1', className)}
    >
      {THEME_ICONS.map((option) => {
        const Icon = option.icon
        const active = theme === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            aria-pressed={active}
            aria-label={t(option.labelKey)}
            title={t(option.labelKey)}
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active ? 'bg-violet-tint text-accent-strong' : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}

function TabLedger({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <div className={cn('rounded-[16px] bg-ink p-3.5 text-ink-foreground', className)}>
      <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--stage-challenge))]" aria-hidden="true" />
        {t('common.temporary')}
      </p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">{t('navigation.footerNote')}</p>
    </div>
  )
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground/85">{children}</p>
  )
}

function NavRow({
  item,
  pathname,
  onNavigate,
  variant,
}: {
  item: NavItem
  pathname: string
  onNavigate?: () => void
  variant: 'desktop' | 'drawer'
}) {
  const { t } = useTranslation()
  const active = isNavActive(item.href, pathname)
  const Icon = item.icon
  const isDrawer = variant === 'drawer'

  return (
    <li>
      <Link
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? 'page' : undefined}
        title={item.descriptionKey ? t(item.descriptionKey) : undefined}
        className={cn(
          'group relative flex items-center gap-3 rounded-[10px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isDrawer ? 'px-3 py-2.5 text-[14.5px]' : 'px-2.5 py-2 text-[14px]',
          active
            ? 'bg-violet-tint font-medium text-accent-strong'
            : isDrawer
              ? 'text-foreground/85 hover:bg-surface-muted'
              : 'text-foreground/80 hover:bg-surface-muted hover:text-foreground'
        )}
      >
        {active ? (
          <span
            className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-accent"
            aria-hidden="true"
          />
        ) : null}
        {item.index ? (
          <span
            className={cn(
              'w-5 font-serif text-[13px] tabular-nums',
              active ? 'text-accent' : 'text-muted-foreground/70 group-hover:text-muted-foreground'
            )}
            aria-hidden="true"
          >
            {item.index}
          </span>
        ) : (
          <Icon
            className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-accent-strong' : 'text-muted-foreground')}
            aria-hidden="true"
          />
        )}
        <span className={item.descriptionKey ? 'flex min-w-0 flex-col' : undefined}>
          <span>{t(item.labelKey)}</span>
          {item.descriptionKey ? <span className="mt-0.5 line-clamp-2 text-[10.5px] font-normal leading-snug text-muted-foreground">{t(item.descriptionKey)}</span> : null}
        </span>
      </Link>
    </li>
  )
}

function SidebarNav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const { t } = useTranslation()
  const variant = onNavigate ? 'drawer' : 'desktop'

  return (
    <>
      <div>
        <GroupLabel>{t('navigation.learn')}</GroupLabel>
        <ul className="mt-2 space-y-0.5">
          {LEARN_NAV.map((item) => (
            <NavRow key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} variant={variant} />
          ))}
        </ul>
      </div>

      <div className="mt-3.5 border-t border-border pt-3">
        <GroupLabel>{t('navigation.assist')}</GroupLabel>
        <ul className="mt-2 space-y-0.5">
          {ASSIST_NAV.map((item) => (
            <NavRow key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} variant={variant} />
          ))}
        </ul>
      </div>

      <div className="mt-3.5 border-t border-border pt-3">
        <GroupLabel>{t('navigation.explore')}</GroupLabel>
        <ul className="mt-2 space-y-0.5">
          {EXPLORE_NAV.map((item) => (
            <NavRow key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} variant={variant} />
          ))}
        </ul>
      </div>

      <div className="mt-3.5 border-t border-border pt-3">
        <GroupLabel>{t('navigation.personal')}</GroupLabel>
        <ul className="mt-2 space-y-0.5">
          {PERSONAL_NAV.map((item) => (
            <NavRow key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} variant={variant} />
          ))}
        </ul>
      </div>

      <div className="mt-3.5 border-t border-border pt-3">
        <GroupLabel>{t('navigation.system')}</GroupLabel>
        <ul className="mt-2 space-y-0.5">
          {UTILITY_NAV.map((item) => (
            <NavRow key={item.href} item={item} pathname={pathname} onNavigate={onNavigate} variant={variant} />
          ))}
        </ul>
      </div>
    </>
  )
}

function LegalLinks({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted-foreground', className)}>
      {LEGAL_NAV.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {t(item.labelKey)}
          </Link>
        </li>
      ))}
      <li aria-hidden="true" className="text-border-strong">
        ·
      </li>
      <li className="inline-flex items-center gap-1">
        <BookOpen className="h-3 w-3" aria-hidden="true" />
        {t('app.title')}
      </li>
    </ul>
  )
}

function DesktopSidebar({ pathname }: { pathname: string }) {
  const { t } = useTranslation()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17.5rem] border-r border-border bg-sidebar lg:flex lg:flex-col">
      <div className="flex h-full flex-col overflow-y-auto px-5 py-6">
        <Logo />
        <p className="mt-2 pl-0.5 font-serif text-[14px] italic leading-snug text-muted-foreground">
          {t('app.tagline')}
        </p>

        <Link
          href="/workspace/new"
          className={buttonStyles({ size: 'md', className: 'mt-6 w-full justify-between px-4' })}
        >
          <span className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('navigation.newInquiry')}
          </span>
          <ArrowRight className="h-4 w-4 opacity-70" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('avenra:open-command'))}
          aria-label={`${t('command.shortcut')} (⌘K / Ctrl+K)`}
          className="mt-2 inline-flex h-10 w-full items-center justify-between gap-2 rounded-[10px] border border-border bg-surface px-3 text-[13px] text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="inline-flex items-center gap-2">
            <Search className="h-4 w-4" aria-hidden="true" />
            {t('command.shortcut')}
          </span>
          <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10.5px] leading-none">
            ⌘K
          </kbd>
        </button>

        <nav aria-label={t('navigation.label')} className="mt-6 flex-1">
          <SidebarNav pathname={pathname} />
        </nav>

        <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t('navigation.appearance')}
          </span>
          <ThemeQuickToggle />
        </div>

        <TabLedger className="mt-4" />
        <LegalLinks className="mt-4 px-1" />
      </div>
    </aside>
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

  const moreActive = MORE_PATHS.some((href) => isNavActive(href, pathname))

  return (
    <div className="min-h-screen bg-background">
      <DesktopSidebar pathname={pathname} />

      <div className="flex min-h-screen flex-col lg:pl-[17.5rem]">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeQuickToggle className="hidden sm:inline-flex" />
            <Link
              href="/workspace/new"
              aria-label={t('navigation.newInquiry')}
              className={buttonStyles({ size: 'icon-sm', className: 'rounded-[10px]' })}
            >
              <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <main
          id="main-content"
          className="min-w-0 flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0"
        >
          {children}
        </main>

        <footer className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
          © 2027 Steven Keefe.
        </footer>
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
          <div
            className="scrim absolute inset-0 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-navigation"
            className="fade-in absolute inset-y-0 left-0 flex w-[min(19.5rem,90vw)] flex-col overflow-y-auto border-r border-border bg-sidebar px-5 pb-5 pt-4 shadow-lift"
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

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                window.setTimeout(() => window.dispatchEvent(new Event('avenra:open-command')), 0)
              }}
              aria-label={`${t('command.shortcut')} (⌘K / Ctrl+K)`}
              className="mt-2 inline-flex h-10 w-full items-center justify-between gap-2 rounded-[10px] border border-border bg-surface px-3 text-[13px] text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-4 w-4" aria-hidden="true" />
                {t('command.shortcut')}
              </span>
              <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10.5px] leading-none">
                ⌘K
              </kbd>
            </button>

            <nav aria-label={t('navigation.label')} className="mt-4 flex flex-col pb-2">
              <SidebarNav pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            </nav>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {t('navigation.appearance')}
              </span>
              <ThemeQuickToggle />
            </div>
            <TabLedger className="mt-4" />
            <LegalLinks className="mt-3 px-1" />
          </div>
        </div>
      ) : null}

      <VoiceControls />
      <CommandMenu />
    </div>
  )
}
