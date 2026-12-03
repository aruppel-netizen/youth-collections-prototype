import { expect, it } from 'vitest'
import { parseParams } from './url'

it('читает все параметры ссылки', () => {
  expect(parseParams('?c=I&b=sticker&v=loud&t=neutral&h=collage')).toEqual({ concept: 'I', brand: 'sticker', volume: 'loud', tone: 'neutral', hints: true, vhead: 'collage' })
})

it('неизвестные значения → значения по умолчанию', () => {
  expect(parseParams('?c=Z&b=x&v=xxx&t=foo&hints=0&h=zz')).toEqual({ concept: 'A', brand: 'base', volume: 'mid', tone: 'auto', hints: false, vhead: 'card' })
})

it('пустая ссылка → значения по умолчанию', () => {
  expect(parseParams('')).toEqual({ concept: 'A', brand: 'base', volume: 'mid', tone: 'auto', hints: true, vhead: 'card' })
})

it('старые ссылки на убранные концепты открывают A', () => {
  expect(parseParams('?c=all').concept).toBe('A')
  expect(parseParams('?c=B').concept).toBe('A')
  expect(parseParams('?c=F1').concept).toBe('A')
})
