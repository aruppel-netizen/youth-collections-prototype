import { expect, it } from 'vitest'
import { collectionLink, flatsLabel } from './collections'

it('ссылка на общую подборку: место и все выбранные вайбы', () => {
  expect(collectionLink('Савёловская', ['park'])).toBe('cian.ru/podborki/savyolovskaya/park')
  expect(collectionLink('Савёловская', ['park', 'near'])).toBe('cian.ru/podborki/savyolovskaya/park-near')
})

it('счётчик подборки склоняется', () => {
  expect(flatsLabel('park')).toBe('214 квартир')
  expect(flatsLabel('study')).toBe('97 квартир')
})
