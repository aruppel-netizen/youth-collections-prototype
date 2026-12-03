/** Подборки по образу жизни: обложка темы (условные фото из public/photos) и подпись-счётчик */
import { THEMES, type ThemeId } from './themes'

export const COVER: Record<ThemeId, string> = {
  park: './photos/bedroom.jpg',
  near: './photos/kitchen.jpg',
  life: './photos/loft.jpg',
  study: './photos/living.jpg',
  water: './photos/lakehouse.jpg',
  ready: './photos/fireplace.jpg',
}

const flats = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'квартира' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'квартиры' : 'квартир')

/** «214 квартир» */
export const flatsLabel = (id: ThemeId) => `${THEMES[id].total.toLocaleString('ru-RU')} ${flats(THEMES[id].total)}`

const SLUG_PLACE: Record<string, string> = { 'Савёловская': 'savyolovskaya', 'Дмитровская': 'dmitrovskaya', 'Бутырская': 'butyrskaya', 'Марьина Роща': 'marina-roshcha', 'Тимирязевская': 'timiryazevskaya' }
/** Ссылка на подборку: место + вайбы, без личных данных. Получатель видит ту же выдачу: подходящие первыми, остальное ниже */
export const collectionLink = (place: string, ids: ThemeId[]) => `cian.ru/podborki/${SLUG_PLACE[place] ?? 'moskva'}/${ids.join('-')}`
