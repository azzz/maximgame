import { describe, expect, it } from 'vitest'
import { pickLocale, translate } from './index'

describe('pickLocale', () => {
  it('takes Russian from the browser languages', () => {
    expect(pickLocale(null, ['ru-RU', 'en-US'])).toBe('ru')
  })

  it('falls back to English for an unsupported language', () => {
    expect(pickLocale(null, ['de-DE'])).toBe('en')
  })

  it('prefers the saved choice over the browser', () => {
    expect(pickLocale('en', ['ru-RU'])).toBe('en')
  })

  it('ignores a saved value that is not a locale', () => {
    expect(pickLocale('xx', ['ru'])).toBe('ru')
  })
})

describe('translate', () => {
  it('returns the text in the chosen locale', () => {
    expect(translate('ru', 'start')).toBe('Поехали')
    expect(translate('en', 'start')).toBe('Go')
  })

  it('substitutes parameters', () => {
    expect(translate('ru', 'day', { n: 3 })).toBe('Сутки 3')
  })

  it('picks the Russian plural form by count', () => {
    expect(translate('ru', 'grenades', { n: 1 })).toBe('1 граната')
    expect(translate('ru', 'grenades', { n: 3 })).toBe('3 гранаты')
    expect(translate('ru', 'grenades', { n: 5 })).toBe('5 гранат')
    expect(translate('ru', 'grenades', { n: 21 })).toBe('21 граната')
  })

  it('picks the English plural form by count', () => {
    expect(translate('en', 'grenades', { n: 1 })).toBe('1 grenade')
    expect(translate('en', 'grenades', { n: 5 })).toBe('5 grenades')
  })
})
