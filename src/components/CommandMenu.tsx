'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  AudioLines,
  Boxes,
  Brain,
  Compass,
  Database,
  FileText,
  FlaskConical,
  Info,
  LayoutDashboard,
  Library,
  MessagesSquare,
  Mic,
  Moon,
  PenLine,
  PlugZap,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { Dialog } from '@/components/Dialog'
import { Input } from '@/components/Input'
import { usePreferences } from '@/lib/preferences'
import { useTranslation } from '@/lib/i18n/use-translation'
import { cn } from '@/lib/utils'

interface CommandEntry {
  id: string
  labelKey: string
  icon: LucideIcon
  group: 'pages' | 'actions'
  run: () => void
}

const PAGE_LINKS: { href: string; labelKey: string; icon: LucideIcon }[] = [
  { href: '/', labelKey: 'navigation.overview', icon: LayoutDashboard },
  { href: '/think', labelKey: 'navigation.think', icon: Brain },
  { href: '/arena', labelKey: 'navigation.arena', icon: Sparkles },
  { href: '/detective', labelKey: 'navigation.detective', icon: FlaskConical },
  { href: '/investigate', labelKey: 'navigation.investigate', icon: Compass },
  { href: '/reflect', labelKey: 'navigation.reflect', icon: PenLine },
  { href: '/companion', labelKey: 'navigation.companion', icon: MessagesSquare },
  { href: '/live', labelKey: 'navigation.live', icon: AudioLines },
  { href: '/models', labelKey: 'navigation.models', icon: Boxes },
  { href: '/library', labelKey: 'navigation.library', icon: Library },
  { href: '/dashboard', labelKey: 'navigation.dashboard', icon: LayoutDashboard },
  { href: '/personalise', labelKey: 'navigation.personalise', icon: SlidersHorizontal },
  { href: '/memory', labelKey: 'navigation.memory', icon: Database },
  { href: '/connectors', labelKey: 'navigation.connectors', icon: PlugZap },
  { href: '/account', labelKey: 'navigation.account', icon: UserRound },
  { href: '/preferences', labelKey: 'navigation.preferences', icon: SlidersHorizontal },
  { href: '/about', labelKey: 'navigation.about', icon: Info },
  { href: '/privacy', labelKey: 'navigation.privacy', icon: ShieldCheck },
  { href: '/terms', labelKey: 'navigation.terms', icon: FileText },
]

/** Keyboard-first quick jump: open with ⌘K / Ctrl+K and Enter to run the first match. */
export function CommandMenu() {
  const router = useRouter()
  const { t } = useTranslation()
  const { setTheme } = usePreferences()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }
    const onOpenRequest = () => setOpen(true)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('avenra:open-command', onOpenRequest)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('avenra:open-command', onOpenRequest)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  const entries = useMemo<CommandEntry[]>(() => {
    const pages: CommandEntry[] = PAGE_LINKS.map((page) => ({
      id: `page-${page.href}`,
      labelKey: page.labelKey,
      icon: page.icon,
      group: 'pages',
      run: () => {
        setOpen(false)
        router.push(page.href)
      },
    }))
    const actions: CommandEntry[] = [
      {
        id: 'action-voice',
        labelKey: 'command.actionVoice',
        icon: Mic,
        group: 'actions',
        run: () => {
          setOpen(false)
          window.setTimeout(() => window.dispatchEvent(new Event('avenra:open-voice')), 0)
        },
      },
      {
        id: 'action-theme-light',
        labelKey: 'command.actionThemeLight',
        icon: Sun,
        group: 'actions',
        run: () => {
          setTheme('light')
          setOpen(false)
        },
      },
      {
        id: 'action-theme-dark',
        labelKey: 'command.actionThemeDark',
        icon: Moon,
        group: 'actions',
        run: () => {
          setTheme('dark')
          setOpen(false)
        },
      },
    ]
    return [...actions, ...pages]
  }, [router, setTheme])

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (terms.length === 0) return entries
    return entries.filter((entry) => {
      const haystack = `${t(entry.labelKey)} ${entry.id}`.toLowerCase()
      return terms.every((term) => haystack.includes(term))
    })
  }, [entries, query, t])

  const safeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0))

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (filtered.length ? (index + 1) % filtered.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (filtered.length ? (index - 1 + filtered.length) % filtered.length : 0))
    } else if (event.key === 'Enter') {
      if (event.nativeEvent.isComposing || event.keyCode === 229) return
      event.preventDefault()
      const target = filtered[safeIndex]
      if (target) target.run()
    }
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      variant="dialog"
      title={t('command.title')}
      description={t('command.description')}
      closeLabel={t('common.close')}
      initialFocus="#command-input"
      className="sm:max-w-lg"
    >
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id="command-input"
          type="search"
          aria-label={t('command.placeholder')}
          aria-controls="command-results"
          aria-activedescendant={filtered[safeIndex] ? `command-${filtered[safeIndex].id}` : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={onInputKeyDown}
          placeholder={t('command.placeholder')}
          className="pl-10"
        />
      </div>

      <p className="mt-2 text-[11.5px] text-muted-foreground">{t('command.hint')}</p>

      <ul id="command-results" aria-label={t('command.title')} className="mt-3 max-h-[320px] space-y-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <li className="rounded-[12px] border border-dashed border-border-strong bg-surface-muted/40 px-3.5 py-4 text-[13px] text-muted-foreground">
            {t('command.empty')}
          </li>
        ) : (
          filtered.map((entry, index) => {
            const Icon = entry.icon
            const active = index === safeIndex
            return (
              <li key={entry.id} id={`command-${entry.id}`}>
                <button
                  type="button"
                  onClick={entry.run}
                  onMouseEnter={() => setActiveIndex(index)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-left text-[13.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active ? 'bg-violet-tint text-accent-strong' : 'text-foreground hover:bg-surface-muted'
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {t(entry.labelKey)}
                  </span>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {t(entry.group === 'actions' ? 'command.groupActions' : 'command.groupPages')}
                  </span>
                </button>
              </li>
            )
          })
        )}
      </ul>
    </Dialog>
  )
}
