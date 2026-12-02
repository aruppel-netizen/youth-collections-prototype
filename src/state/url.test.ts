import { expect, it } from 'vitest'
import { parseParams } from './url'

it('читает все параметры ссылки', () => {
  expect(parseParams('?c=B&b=sticker&v=loud&t=neutral')).toEqual({ concept: 'B', brand: 'sticker', volume: 'loud', tone: 'neutral', hints: true })
})

it('неизвестные значения → значения по умолчанию', () => {
  expect(parseParams('?c=Z&b=x&v=xxx&t=foo&hints=0')).toEqual({ concept: 'all', brand: 'base', volume: 'mid', tone: 'auto', hints: false })
})

it('пустая ссылка → значения по умолчанию', () => {
  expect(parseParams('')).toEqual({ concept: 'all', brand: 'base', volume: 'mid', tone: 'auto', hints: true })
})
