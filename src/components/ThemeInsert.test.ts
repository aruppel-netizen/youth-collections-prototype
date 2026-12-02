import { expect, it } from 'vitest'
import { pillMeta } from './ThemeInsert'

it('подпись пилюли — ближайшее расстояние из доказательств', () => {
  expect(pillMeta('park')).toBe('4 мин')   // Савёловский сквер — 4 мин
})

it('у темы без расстояний — число объявлений', () => {
  expect(pillMeta('ready')).toBe('173')
})
