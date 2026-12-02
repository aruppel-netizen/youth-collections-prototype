import { expect, it } from 'vitest'
import { LISTINGS } from './listings'
import { THEMES } from './themes'
import { pinColor } from './pinColor'

it('подходящий пин — цвет первой подходящей темы, не синий действий', () => {
  const l = LISTINGS.find((x) => x.themes.park && !x.themes.water)!
  expect(pinColor(l, ['water', 'park'])).toBe(THEMES.park.color)
})

it('нет активных тем или объявление не подходит → null (обычный белый пин)', () => {
  const l = LISTINGS.find((x) => !x.themes.water)!
  expect(pinColor(l, [])).toBeNull()
  expect(pinColor(l, ['water'])).toBeNull()
})
