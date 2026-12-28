import { formatDistanceToNow } from 'date-fns'
import { enUS, id as idLocale } from 'date-fns/locale'
import type { Language } from '@/lib/i18n/use-translation'

/** Human-readable relative time, localized for English and Indonesian. */
export function formatRelative(isoDate: string, language: Language): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  return formatDistanceToNow(date, {
    addSuffix: true,
    locale: language === 'id' ? idLocale : enUS,
  })
}
