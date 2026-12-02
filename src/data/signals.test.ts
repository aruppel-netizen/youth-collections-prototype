import { expect, it } from 'vitest'
import { LISTINGS } from './listings'
import { districtFacts, signalTheme } from './signals'

it('сигнал: тема, общая для 2+ сохранённых или открытых объявлений', () => {
  // 1 и 3 — оба у парка
  expect(signalTheme(LISTINGS, [1, 3], [])).toBe('park')
})

it('одного объявления мало — сигнала нет', () => {
  expect(signalTheme(LISTINGS, [1], [])).toBeNull()
})

it('тему, от которой отказались («Не важно»), больше не предлагаем', () => {
  expect(signalTheme(LISTINGS, [1, 3], ['park'])).not.toBe('park')
})

it('паспорт района: по одному доказательству на тему, сначала окружение, без «Всё уже есть»', () => {
  const f = districtFacts(LISTINGS)
  expect(f.length).toBeGreaterThanOrEqual(3)
  expect(f.map((x) => x.theme)).not.toContain('ready')
  expect(new Set(f.map((x) => x.theme)).size).toBe(f.length)
  expect(f[0]).toMatchObject({ theme: 'park', text: 'Савёловский сквер · 4 мин' })
})
