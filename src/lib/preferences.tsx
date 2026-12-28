'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type ThemeChoice = 'system' | 'light' | 'dark'
export type MotionChoice = 'system' | 'reduced'

export const THEME_STORAGE_KEY = 'avenra-theme'
export const MOTION_STORAGE_KEY = 'avenra-motion'

const THEME_OPTIONS: ThemeChoice[] = ['system', 'light', 'dark']
const MOTION_OPTIONS: MotionChoice[] = ['system', 'reduced']

interface PreferencesContextValue {
  theme: ThemeChoice
  motion: MotionChoice
  resolvedTheme: 'light' | 'dark'
  setTheme: (next: ThemeChoice) => void
  setMotion: (next: MotionChoice) => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

function readStored<T extends string>(key: string, allowed: T[], fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = window.localStorage.getItem(key)
    if (stored && (allowed as string[]).includes(stored)) return stored as T
  } catch {
    // Storage can be unavailable in private modes; fall through to the default.
  }
  return fallback
}

function systemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function resolveTheme(choice: ThemeChoice): 'light' | 'dark' {
  if (choice === 'system') return systemPrefersDark() ? 'dark' : 'light'
  return choice
}

/** Applies the resolved theme and motion choice to <html>. */
export function applyPreferences(theme: ThemeChoice, motion: MotionChoice) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const resolved = resolveTheme(theme)
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
  root.dataset.theme = resolved
  if (motion === 'reduced') {
    root.dataset.motion = 'reduced'
  } else {
    delete root.dataset.motion
  }
}

/**
 * Inline script for the document head. Runs before paint so a stored or
 * system theme never flashes the wrong canvas. Keep in sync with the provider.
 */
export const PREFERENCES_BOOT_SCRIPT = `(function(){try{var r=document.documentElement;var t=localStorage.getItem('${THEME_STORAGE_KEY}')||'system';var m=localStorage.getItem('${MOTION_STORAGE_KEY}')||'system';var d=t==='dark'||(t!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){r.classList.add('dark')}r.style.colorScheme=d?'dark':'light';r.dataset.theme=d?'dark':'light';if(m==='reduced'){r.dataset.motion='reduced'}}catch(e){}})();`

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeChoice>('system')
  const [motion, setMotionState] = useState<MotionChoice>('system')
  const [systemDark, setSystemDark] = useState(false)

  useEffect(() => {
    setThemeState(readStored(THEME_STORAGE_KEY, THEME_OPTIONS, 'system'))
    setMotionState(readStored(MOTION_STORAGE_KEY, MOTION_OPTIONS, 'system'))
    setSystemDark(systemPrefersDark())
    if (typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    applyPreferences(theme, motion)
  }, [theme, motion, systemDark])

  const setTheme = useCallback((next: ThemeChoice) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Preference simply won't persist if storage is unavailable.
    }
    setThemeState(next)
  }, [])

  const setMotion = useCallback((next: MotionChoice) => {
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next)
    } catch {
      // Preference simply won't persist if storage is unavailable.
    }
    setMotionState(next)
  }, [])

  const resolvedTheme: 'light' | 'dark' =
    theme === 'system' ? (systemDark ? 'dark' : 'light') : theme

  const value = useMemo<PreferencesContextValue>(
    () => ({ theme, motion, resolvedTheme, setTheme, setMotion }),
    [theme, motion, resolvedTheme, setTheme, setMotion]
  )

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext)
  if (!context) {
    throw new Error('usePreferences must be used inside PreferencesProvider')
  }
  return context
}
