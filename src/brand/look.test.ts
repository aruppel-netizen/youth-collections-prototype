import { describe, expect, it } from 'vitest'
import { look, resolveTone } from './look'
import { BRANDS } from './brands'
import { fresh, reducer } from '../state/store'

describe('look: стиль × громкость', () => {
  it('базовый на «тихо» — без заливок, обложек и анимации', () => {
    expect(look('base', 'quiet')).toMatchObject({ chipFill: 'none', badgeFill: 'none', headerBg: 'none', cover: 'none', motion: false })
  })
  it('громкость главнее стиля: стикер на «тихо» без заливки', () => {
    expect(look('sticker', 'quiet').chipFill).toBe('none')
  })
  it('стикер на «громко» — заливка цветом темы и анимация', () => {
    expect(look('sticker', 'loud')).toMatchObject({ chipFill: 'solid', badgeFill: 'solid', motion: true })
  })
  it('базовый на «громко» — тинт, паттерн в шапке, обложка', () => {
    expect(look('base', 'loud')).toMatchObject({ chipFill: 'tint', headerBg: 'pattern', cover: 'full' })
  })
  it('базовый на «средне» — тинт без анимации', () => {
    expect(look('base', 'mid')).toMatchObject({ chipFill: 'tint', badgeFill: 'tint', headerBg: 'tint', motion: false })
  })
  it('сториз: размер кружка и обложка растут с громкостью', () => {
    expect(look('stories', 'quiet')).toMatchObject({ cover: 'muted', storySize: 44 })
    expect(look('stories', 'loud')).toMatchObject({ cover: 'full', storySize: 64 })
  })
})

describe('resolveTone', () => {
  it('auto берёт тон стиля, явный тон его перекрывает', () => {
    expect(resolveTone('auto', BRANDS.sticker)).toBe('informal')
    expect(resolveTone('neutral', BRANDS.sticker)).toBe('neutral')
    expect(resolveTone('auto', BRANDS.base)).toBe('neutral')
  })
})

describe('reducer', () => {
  it('смена концепта сбрасывает темы и экран, но сохраняет громкость и тон', () => {
    let s = fresh('B', 'base')
    s = reducer(s, { type: 'volume', id: 'loud' })
    s = reducer(s, { type: 'tone', id: 'neutral' })
    s = reducer(s, { type: 'toggleTheme', id: 'park' })
    s = reducer(s, { type: 'concept', id: 'C' })
    expect(s.volume).toBe('loud')
    expect(s.tone).toBe('neutral')
    expect(s.themes).toEqual([])
    expect(s.screen).toBe('map')
  })
})
