import type { en } from './en'

/** Plural forms keyed by Intl.PluralRules categories. */
export type PluralMessage = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }

/** A UI string, or a set of plural forms. */
export type Message = string | PluralMessage

/** A key of the English catalog. Every other catalog must define the same keys. */
export type MessageKey = keyof typeof en

/** A full catalog for one locale. */
export type Messages = Record<MessageKey, Message>
