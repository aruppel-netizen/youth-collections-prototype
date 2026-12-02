import type { IconName } from '../components/Icon'
import type { ThemeId } from './themes'

/** Доказательство, почему объявление в теме: иконка, что рядом, сколько идти */
export interface Proof {
  icon: IconName
  what: string
  dist?: string
}

export interface Listing {
  id: number
  price: number
  rooms: string
  area: number
  floor: string
  addr: string
  metro: string
  min: number
  owner: boolean
  /** Номер палитры иллюстрации-заглушки (фолбэк) */
  pal: number
  /** Фото интерьера из прод-подобного набора */
  photo: string
  /** Координаты для Яндекс Карт (условные, рядом с адресом) */
  lat: number
  lng: number
  /** Координаты пина на условной карте 375×768 */
  x: number
  y: number
  themes: Partial<Record<ThemeId, Proof>>
}

// Условные объявления: аренда надолго, район Савёловской
export const LISTINGS: Listing[] = [
  { id: 1, price: 52000, rooms: 'Студия', area: 28, floor: '7/12', addr: 'Бутырская ул., 8', metro: 'Савёловская', min: 6, owner: true, pal: 0, photo: './photos/oldroom.jpg', lat: 55.7957, lng: 37.5843, x: 170, y: 300,
    themes: { park: { icon: 'tree', what: 'Парк «Дубки»', dist: '9 мин пешком' }, near: { icon: 'bag', what: 'Магазин, аптека, кофейня', dist: 'до 4 мин' }, ready: { icon: 'sofa', what: 'Мебель и техника — по фото и описанию' } } },
  { id: 2, price: 58500, rooms: '1-комн.', area: 36, floor: '4/9', addr: 'Новодмитровская ул., 2к1', metro: 'Дмитровская', min: 5, owner: false, pal: 1, photo: './photos/living.jpg', lat: 55.8041, lng: 37.5866, x: 120, y: 240,
    themes: { life: { icon: 'cup', what: '14 кафе и баров', dist: 'в 10 мин' }, near: { icon: 'bag', what: 'Супермаркет в доме' }, study: { icon: 'cap', what: 'МГТУ «Станкин»', dist: '12 мин' } } },
  { id: 3, price: 47000, rooms: 'Студия', area: 24, floor: '3/5', addr: 'ул. Вятская, 35', metro: 'Савёловская', min: 11, owner: true, pal: 2, photo: './photos/loft.jpg', lat: 55.7978, lng: 37.5788, x: 230, y: 380,
    themes: { park: { icon: 'tree', what: 'Савёловский сквер', dist: '4 мин' }, water: { icon: 'wave', what: 'Бутырский пруд', dist: '7 мин' } } },
  { id: 4, price: 65000, rooms: '1-комн.', area: 41, floor: '11/17', addr: 'Складочная ул., 1с4', metro: 'Савёловская', min: 8, owner: false, pal: 3, photo: './photos/greykitchen.jpg', lat: 55.8006, lng: 37.5958, x: 250, y: 250,
    themes: { life: { icon: 'cup', what: 'Хлебозавод №9, события по выходным', dist: '6 мин' }, ready: { icon: 'sofa', what: 'Свежий ремонт, вся техника' } } },
  { id: 5, price: 49000, rooms: 'Студия', area: 26, floor: '2/9', addr: 'ул. Руставели, 13', metro: 'Бутырская', min: 7, owner: true, pal: 4, photo: './photos/bedroom.jpg', lat: 55.8108, lng: 37.5912, x: 150, y: 150,
    themes: { study: { icon: 'cap', what: 'РГГУ и МИИТ', dist: '15 мин' }, near: { icon: 'bag', what: 'Рынок и аптека', dist: '3 мин' }, park: { icon: 'tree', what: 'Останкинская дубрава', dist: '14 мин' } } },
  { id: 6, price: 72000, rooms: '2-комн.', area: 48, floor: '6/14', addr: 'ул. Нижняя Масловка, 5', metro: 'Савёловская', min: 10, owner: true, pal: 5, photo: './photos/brick.jpg', lat: 55.7926, lng: 37.5722, x: 290, y: 330,
    themes: { water: { icon: 'wave', what: 'Набережная Яузы', dist: '12 мин' }, park: { icon: 'tree', what: 'Тимирязевский парк', dist: '15 мин' }, ready: { icon: 'sofa', what: 'Мебель, посудомойка, кондиционер' } } },
  { id: 7, price: 55000, rooms: '1-комн.', area: 33, floor: '9/12', addr: 'Полковая ул., 3', metro: 'Марьина Роща', min: 9, owner: false, pal: 6, photo: './photos/kitchen.jpg', lat: 55.7981, lng: 37.6079, x: 320, y: 200,
    themes: { life: { icon: 'cup', what: 'Бары и кинотеатр', dist: '8 мин' }, near: { icon: 'bag', what: 'ТЦ и фитнес', dist: '5 мин' } } },
  { id: 8, price: 44000, rooms: 'Студия', area: 22, floor: '5/5', addr: 'ул. Хуторская 2-я, 28', metro: 'Дмитровская', min: 13, owner: true, pal: 7, photo: './photos/fireplace.jpg', lat: 55.8063, lng: 37.5702, x: 80, y: 330,
    themes: { study: { icon: 'cap', what: 'Тимирязевская академия', dist: '10 мин' }, park: { icon: 'tree', what: 'Лесная опытная дача', dist: '11 мин' } } },
]

export const PLACES = ['Савёловская', 'Дмитровская', 'Бутырская', 'Марьина Роща', 'Тимирязевская']

/** Родительный падеж для «Жить у …» */
export const PLACE_GEN: Record<string, string> = {
  'Савёловская': 'Савёловской', 'Дмитровская': 'Дмитровской', 'Бутырская': 'Бутырской',
  'Марьина Роща': 'Марьиной Рощи', 'Тимирязевская': 'Тимирязевской',
}

export const HISTORY: [IconName, string][] = [
  ['clock', 'снять студию у Савёловской до 55 тыс.'],
  ['clock', 'однушка рядом с парком'],
  ['search', 'Снять надолго в Москве'],
  ['search', 'Снять посуточно в Петербурге'],
]

export const BROAD_TOTAL = 1240
