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

type LL = [number, number]
/** Зоны слоёв «Вайб района» на Яндекс Картах вокруг Савёловской (условные) */
export const LAYER_GEO: Partial<Record<ThemeId, { polygons?: LL[][]; points?: LL[] }>> = {
  park: { polygons: [
    [[55.8172, 37.5688], [55.8180, 37.5786], [55.8128, 37.5800], [55.8120, 37.5700]],           // парк «Дубки»
    [[55.7948, 37.5878], [55.7950, 37.5912], [55.7928, 37.5915], [55.7927, 37.5880]],           // Савёловский сквер
    [[55.8030, 37.5600], [55.8052, 37.5668], [55.8010, 37.5690], [55.7996, 37.5620]],           // Лесная опытная дача (край)
  ] },
  water: { polygons: [
    [[55.8150, 37.5736], [55.8156, 37.5762], [55.8140, 37.5766], [55.8136, 37.5741]],           // пруд в Дубках
    [[55.7905, 37.6095], [55.7935, 37.6125], [55.7925, 37.6160], [55.7895, 37.6130]],           // пруд у Марьиной Рощи
  ] },
  life: { points: [[55.8028, 37.5868], [55.8022, 37.5880], [55.8034, 37.5856], [55.7990, 37.6060], [55.7975, 37.6090], [55.7965, 37.5850]] },
  near: { points: [[55.7950, 37.5860], [55.8045, 37.5880], [55.8100, 37.5925], [55.7985, 37.6065], [55.7930, 37.5735], [55.8010, 37.5945]] },
  study: { points: [[55.7887, 37.5945], [55.7889, 37.6080], [55.8075, 37.5690]] },
}
