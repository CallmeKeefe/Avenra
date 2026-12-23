'use client'

/**
 * Lightweight i18n hook for Avenra
 * Uses localStorage to remember language preference, falls back to browser language
 */

import { useState, useEffect, useCallback } from 'react';
import en from './dictionaries/en.json';
import id from './dictionaries/id.json';

type Language = 'en' | 'id';

const dictionaries: Record<Language, Record<string, any>> = {
  en,
  id,
};

const LANGUAGE_KEY = 'avenra-language';

export function useTranslation() {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    // Try localStorage first
    const storedLang = localStorage.getItem(LANGUAGE_KEY) as Language | null;
    if (storedLang && ['en', 'id'].includes(storedLang)) {
      setLanguage(storedLang);
      return;
    }

    // Fall back to browser language detection
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('id')) {
      setLanguage('id');
    } else {
      setLanguage('en');
    }
  }, []);

  const setLanguageStored = useCallback((lang: Language) => {
    setLanguage(lang);
    localStorage.setItem(LANGUAGE_KEY, lang);
  }, []);

  const t = useCallback((key: string): string => {
    const dict = dictionaries[language] || dictionaries.en;
    return key.split('.').reduce((acc: any, k) => acc?.[k], dict) || key;
  }, [language]);

  return { t, language, setLanguage: setLanguageStored };
}

export type { Language };