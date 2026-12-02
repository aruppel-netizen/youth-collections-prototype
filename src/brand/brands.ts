/**
 * Бренд-направления подборок.
 *
 * Принцип (решение встречи 30.11): сильный брендинг, но без отдельного пути.
 * Бренд живёт только в элементах сквозного пути — чипс, слой карты, бейдж в карточке,
 * блок «Почему в теме», пуш «Следить», шапка темы. Новых разделов не появляется.
 *
 * Интенсивность бренда растёт с вовлечённостью:
 *   сигнал (тема только предложена) → тихо;
 *   тема выбрана → бренд в полную силу (цвет темы, пиктограмма, обложка).
 */
import type { Theme } from '../data/themes'

export type BrandId = 'base' | 'sticker' | 'stories'

export interface Brand {
  id: BrandId
  name: string
  desc: string
  /** Как называем семейство тем в интерфейсе */
  family: string
  /** Тон названий тем */
  tone: 'neutral' | 'informal'
  /** Вид чипса темы */
  chip: 'outline' | 'sticker' | 'story'
  /** Вид бейджа-доказательства в карточке */
  badge: 'soft' | 'sticker'
  /** Что проверяем у ком-дизайнеров и на тесте */
  question: string
}

export const BRANDS: Record<BrandId, Brand> = {
  base: {
    id: 'base', name: 'Базовый Циан', family: 'Образ жизни', tone: 'neutral', chip: 'outline', badge: 'soft',
    desc: 'Темы целиком на DS Циана: нейтральные чипсы, пиктограмма темы в кружке, нейтральные названия.',
    question: 'Хватает ли этого, чтобы тему отличали от фильтра?',
  },
  sticker: {
    id: 'sticker', name: 'Стикеры', family: 'Вайб района', tone: 'informal', chip: 'sticker', badge: 'sticker',
    desc: 'У каждой темы своя пара «цвет + пиктограмма», как стикер. Неформальные названия: «Есть где гулять», «Заезжай с чемоданом».',
    question: 'Добавляет ли «удовольствия» у 18–24 и не выглядит ли кринжово у 25–34?',
  },
  stories: {
    id: 'stories', name: 'Сториз-обложки', family: 'Подборки', tone: 'informal', chip: 'story', badge: 'soft',
    desc: 'Темы как кружки-сториз с обложкой-сценой района (ФГ: «кружочки а-ля сториз» добавляют эмоций).',
    question: 'Тянет ли формат «вдохновения» и не уводит ли от выдачи?',
  },
}

export const BRAND_ORDER: BrandId[] = ['base', 'sticker', 'stories']

export const themeName = (t: Theme, tone: 'neutral' | 'informal') => (tone === 'informal' ? t.informal : t.name)
