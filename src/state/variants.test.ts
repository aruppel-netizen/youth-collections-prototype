import { expect, it } from 'vitest'
import { conceptOn } from '../concepts/registry'
import { parseParams } from './url'
import { fresh, reducer } from './store'

it('сквозной путь включает A–D, но не альтернативы R1, R2, F1, F2', () => {
  expect(['A', 'B', 'C', 'D'].every((c) => conceptOn('all', c as never))).toBe(true)
  expect(['R1', 'R2', 'F1', 'F2'].some((c) => conceptOn('all', c as never))).toBe(false)
})

it('альтернатива включена только сама', () => {
  expect(conceptOn('R1', 'R1')).toBe(true)
  expect(conceptOn('R1', 'B')).toBe(false)
  expect(conceptOn('F2', 'D')).toBe(false)
})

it('ссылка открывает новые концепты на своих экранах', () => {
  expect(parseParams('?c=R2').concept).toBe('R2')
  expect(fresh('R1', 'base').screen).toBe('results')
  expect(fresh('F1', 'base').screen).toBe('filters')
})

it('шторка тем и сортировка: выбор сортировки по образу жизни, смена концепта сбрасывает', () => {
  let s = fresh('R2', 'base')
  s = reducer(s, { type: 'sheet', id: 'sort' })
  expect(s.sheet).toBe('sort')
  s = reducer(s, { type: 'sort', id: 'life' })
  expect(s.sort).toBe('life')
  s = reducer(s, { type: 'sheet', id: null })
  expect(s.sheet).toBeNull()
  s = reducer(s, { type: 'concept', id: 'R1' })
  expect(s.sort).toBe('default')
})

it('снять тему крестиком из полоски', () => {
  let s = fresh('F2', 'base')
  s = reducer(s, { type: 'toggleTheme', id: 'park' })
  s = reducer(s, { type: 'removeTheme', id: 'park' })
  expect(s.themes).toEqual([])
})
