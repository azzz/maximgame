import { en } from './en'
import { ru } from './ru'
import type { Message, MessageKey, Messages } from './types'

/** A language the game ships in. */
export type Locale = 'en' | 'ru'

/** Supported locales, the first one is the fallback. */
export const LOCALES: readonly Locale[] = ['en', 'ru']

const CATALOGS: Record<Locale, Messages> = { en, ru }

const isLocale = (v: string | null): v is Locale => LOCALES.includes(v as Locale)

/** Chooses the locale: the saved choice, then the first supported browser language, then English. */
export function pickLocale(saved: string | null, languages: readonly string[]): Locale {
  if (isLocale(saved)) return saved
  for (const lang of languages) {
    const base = lang.toLowerCase().split('-')[0] ?? ''
    if (isLocale(base)) return base
  }
  return 'en'
}

/** Returns the message for key in locale with {name} placeholders filled from params. A plural message picks its form by params.n. */
export function translate(locale: Locale, key: MessageKey, params: Record<string, string | number> = {}): string {
  const text = form(locale, CATALOGS[locale][key], params.n)
  return text.replace(/\{(\w+)\}/g, (all, name: string) => (name in params ? String(params[name]) : all))
}

function form(locale: Locale, message: Message, n: string | number | undefined): string {
  if (typeof message === 'string') return message
  const rule = new Intl.PluralRules(locale).select(Number(n ?? 0))
  return message[rule] ?? message.other
}
