/**
 * Громкость бренда. Стиль (Базовый / Стикеры / Сториз) задаёт форму элемента,
 * громкость — интенсивность внутри формы. При конфликте громкость главнее.
 */
import type { Brand, BrandId } from './brands'

export type Volume = 'quiet' | 'mid' | 'loud'
export type ToneMode = 'auto' | 'neutral' | 'informal'
export type Tone = 'neutral' | 'informal'

export interface Look {
  chipFill: 'none' | 'tint' | 'solid'
  badgeFill: 'none' | 'tint' | 'solid'
  headerBg: 'none' | 'tint' | 'pattern'
  cover: 'none' | 'muted' | 'full'
  motion: boolean
  storySize: number
}

export const VOLUMES: Volume[] = ['quiet', 'mid', 'loud']
export const VOLUME_NAME: Record<Volume, string> = { quiet: 'Тихо', mid: 'Средне', loud: 'Громко' }
export const TONES: ToneMode[] = ['auto', 'neutral', 'informal']
export const TONE_NAME: Record<ToneMode, string> = { auto: 'Как в стиле', neutral: 'Нейтральный', informal: 'Неформальный' }

const STORY_SIZE: Record<Volume, number> = { quiet: 44, mid: 54, loud: 64 }

export function look(style: BrandId, volume: Volume): Look {
  const stories = style === 'stories'
  if (volume === 'quiet') {
    return { chipFill: 'none', badgeFill: 'none', headerBg: 'none', cover: stories ? 'muted' : 'none', motion: false, storySize: STORY_SIZE.quiet }
  }
  if (volume === 'mid') {
    return { chipFill: 'tint', badgeFill: 'tint', headerBg: 'tint', cover: stories ? 'full' : 'none', motion: false, storySize: STORY_SIZE.mid }
  }
  const fill = style === 'sticker' ? 'solid' : 'tint'
  return { chipFill: fill, badgeFill: fill, headerBg: 'pattern', cover: 'full', motion: true, storySize: STORY_SIZE.loud }
}

/** Интенсивность растёт с вовлечённостью: пока тему только предлагаем — на ступень тише */
export const quieter = (v: Volume): Volume => (v === 'loud' ? 'mid' : 'quiet')

export const resolveTone = (mode: ToneMode, brand: Brand): Tone => (mode === 'auto' ? brand.tone : mode)
