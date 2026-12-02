import { expect, it } from 'vitest'
import { parseParams } from './url'

it('читает все параметры ссылки', () => {
  expect(parseParams('?c=I&b=sticker&v=loud&t=neutral')).toEqual({ concept: 'I', brand: 'sticker', volume: 'loud', tone: 'neutral', hints: true })
})

it('неизвестные значения → значения по умолчанию', () => {
  expect(parseParams('?c=Z&b=x&v=xxx&t=foo&hints=0')).toEqual({ concept: 'A', brand: 'base', volume: 'mid', tone: 'auto', hints: false })
})

it('пустая ссылка → значения по умолчанию', () => {
  expect(parseParams('')).toEqual({ concept: 'A', brand: 'base', volume: 'mid', tone: 'auto', hints: true })
})

it('старые ссылки на убранные концепты открывают A', () => {
  expect(parseParams('?c=all').concept).toBe('A')
  expect(parseParams('?c=B').concept).toBe('A')
  expect(parseParams('?c=F1').concept).toBe('A')
})
