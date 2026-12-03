import { expect, it } from 'vitest'
import { CONCEPTS, CONCEPT_ORDER, EXTRA_ORDER, conceptOn } from '../concepts/registry'
import { parseParams } from './url'
import { fresh, reducer } from './store'

it('каждый концепт включён только сам — сквозного пути больше нет', () => {
  expect(conceptOn('R1', 'R1')).toBe(true)
  expect(conceptOn('R1', 'I')).toBe(false)
  expect(conceptOn('U', 'K')).toBe(false)
})

it('набор концептов: A, A2, D, U, K, C, R1, R2 и ещё вставки I, I2, I3; F2 влился в D', () => {
  expect(CONCEPT_ORDER).toEqual(['A', 'A2', 'D', 'U', 'K', 'C', 'R1', 'R2'])
  expect(EXTRA_ORDER).toEqual(['I', 'I2', 'I3'])
  expect(Object.keys(CONCEPTS).sort()).toEqual(['A', 'A2', 'C', 'D', 'I', 'I2', 'I3', 'K', 'R1', 'R2', 'U'])
})

it('вставка в выдаче открывается на выдаче', () => {
  expect(fresh('I', 'base').screen).toBe('results')
})

it('ссылка открывает новые концепты на своих экранах', () => {
  expect(parseParams('?c=R2').concept).toBe('R2')
  expect(fresh('R1', 'base').screen).toBe('results')
  expect(fresh('D', 'base').screen).toBe('filters')
  expect(parseParams('?c=F2').concept).toBe('D')
  expect(fresh('U', 'base').screen).toBe('results')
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
  let s = fresh('D', 'base')
  s = reducer(s, { type: 'toggleTheme', id: 'park' })
  s = reducer(s, { type: 'removeTheme', id: 'park' })
  expect(s.themes).toEqual([])
})

it('сохранение, «Не важно» и «Показать на карте» из паспорта района', () => {
  let s = fresh('I2', 'base')
  s = reducer(s, { type: 'save', id: 1 })
  s = reducer(s, { type: 'save', id: 3 })
  expect(s.saved).toEqual([1, 3])
  s = reducer(s, { type: 'save', id: 1 })
  expect(s.saved).toEqual([3])
  s = reducer(s, { type: 'dismiss', id: 'park' })
  expect(s.dismissed).toEqual(['park'])
  s = reducer(fresh('I3', 'base'), { type: 'mapLayers', ids: ['park', 'life'] })
  expect(s).toMatchObject({ screen: 'map', layers: ['park', 'life'] })
})

it('C: из карты открываем подборку списком по включённым слоям', () => {
  let s = fresh('C', 'base')
  s = reducer(s, { type: 'toggleLayer', id: 'park' })
  s = reducer(s, { type: 'openCollection', ids: s.layers })
  expect(s).toMatchObject({ screen: 'results', themes: ['park'] })
})
