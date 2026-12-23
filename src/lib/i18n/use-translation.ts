'use client'

/**
 * Lightweight i18n hook for Avenra.
 * The interface language preference is remembered in localStorage; session data is not.
 */

import { useCallback, useEffect, useState } from 'react'
import en from './dictionaries/en.json'
import id from './dictionaries/id.json'

type Language = 'en' | 'id'

type Dictionary = Record<string, unknown>

const dictionaries: Record<Language, Dictionary> = { en, id }

const LANGUAGE_KEY = 'avenra-language'
const listeners = new Set<() => void>()

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'id'
}

function resolveKey(dictionary: Dictionary, key: string): unknown {
  return key.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part]
    }
    return undefined
  }, dictionary)
}

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'en'
  try {
    const stored = window.localStorage.getItem(LANGUAGE_KEY)
    if (isLanguage(stored)) return stored
  } catch {
    // Storage can be unavailable in private modes; fall through to browser language.
  }
  const browserLanguage = window.navigator.language.toLowerCase()
  return browserLanguage.startsWith('id') ? 'id' : 'en'
}

export function useTranslation() {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    const sync = () => setLanguageState(readStoredLanguage())
    sync()
    listeners.add(sync)
    return () => {
      listeners.delete(sync)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    try {
      window.localStorage.setItem(LANGUAGE_KEY, next)
    } catch {
      // Preference simply won't persist if storage is unavailable.
    }
    setLanguageState(next)
    listeners.forEach((listener) => listener())
  }, [])

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const value = resolveKey(dictionaries[language], key) ?? resolveKey(dictionaries.en, key)
      if (typeof value !== 'string') return key
      if (!vars) return value
      return value.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in vars ? String(vars[name]) : match
      )
    },
    [language]
  )

  const tList = useCallback(
    (key: string): string[] => {
      const value = resolveKey(dictionaries[language], key) ?? resolveKey(dictionaries.en, key)
      return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
    },
    [language]
  )

  return { t, tList, language, setLanguage }
}

export type { Language }
