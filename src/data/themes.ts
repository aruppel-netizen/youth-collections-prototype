import type { IconName } from '../components/Icon'

export type ThemeId = 'park' | 'near' | 'life' | 'study' | 'water' | 'ready'

export interface Theme {
  id: ThemeId
  /** Нейтральное название — для бренда «Базовый Циан» */
  name: string
  /** Неформальное название — для теста тона (гипотеза H13) */
  informal: string
  /** Цвет темы: один и тот же в чипсе, слое карты, бейдже, пуше */
  color: string
  icon: IconName
  /** Сколько объявлений в теме по Москве (условно) */
  total: number
  /** Название слоя на карте; null — темы нет на карте */
  layer: string | null
}

export const THEMES: Record<ThemeId, Theme> = {
  park:  { id: 'park',  name: 'Рядом парк',       informal: 'Есть где гулять',      color: '#2f9e55', icon: 'tree', total: 214, layer: 'Парки и скверы' },
  near:  { id: 'near',  name: 'Всё рядом',        informal: 'Всё в шаговой',        color: '#0468FF', icon: 'bag',  total: 388, layer: 'Магазины и сервисы' },
  life:  { id: 'life',  name: 'Насыщенная жизнь', informal: 'Движ рядом',           color: '#d6408b', icon: 'cup',  total: 156, layer: 'Кафе, бары, события' },
  study: { id: 'study', name: 'Близко к учёбе',   informal: 'До пар без пробок',    color: '#7a4dd8', icon: 'cap',  total: 97,  layer: 'Вузы и колледжи' },
  water: { id: 'water', name: 'У воды',           informal: 'Ближе к воде',         color: '#1aa0c8', icon: 'wave', total: 61,  layer: 'Вода и набережные' },
  ready: { id: 'ready', name: 'Всё уже есть',     informal: 'Заезжай с чемоданом',  color: '#e08a12', icon: 'sofa', total: 173, layer: null },
}

export const THEME_ORDER: ThemeId[] = ['park', 'near', 'life', 'study', 'water', 'ready']
export const MAP_LAYERS: ThemeId[] = ['park', 'water', 'life', 'near', 'study']

/** Свободный текст в поиске → тема (вариант A ловит «образные» запросы) */
export const FREE_TEXT: [RegExp, ThemeId][] = [
  [/парк|зелен|сквер|гулять/i, 'park'],
  [/вуз|учеб|универ|институт|пар/i, 'study'],
  [/вод|набереж|пруд|рек/i, 'water'],
  [/бар|кафе|движ|жизн/i, 'life'],
  [/рядом|магазин|инфраструкт|шаговой/i, 'near'],
  [/мебел|техник|заезж|чемодан/i, 'ready'],
]
