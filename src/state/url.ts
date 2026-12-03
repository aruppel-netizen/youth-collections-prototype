/** Параметры ссылки: ?c=B&b=sticker&v=loud&t=neutral&hints=0 */
import { CONCEPTS, type ConceptId } from '../concepts/registry'
import { BRANDS, type BrandId } from '../brand/brands'
import { TONES, VOLUMES, type ToneMode, type Volume } from '../brand/look'

/** Шапка выдачи-подборки: открытка, плейлист, коллаж — сравниваем */
export const VHEADS = ['card', 'list', 'collage'] as const
export type VHead = (typeof VHEADS)[number]
export const VHEAD_NAME: Record<VHead, string> = { card: 'Открытка', list: 'Плейлист', collage: 'Коллаж' }

export interface Params { concept: ConceptId; brand: BrandId; volume: Volume; tone: ToneMode; hints: boolean; vhead: VHead }

const pick = <T extends string>(v: string | null, ok: readonly T[], def: T): T => (v && (ok as readonly string[]).includes(v) ? (v as T) : def)

export function parseParams(search: string): Params {
  const p = new URLSearchParams(search)
  return {
    // F2 влился в D: старые ссылки открывают фильтры
    concept: pick(p.get('c') === 'F2' ? 'D' : p.get('c'), Object.keys(CONCEPTS) as ConceptId[], 'A'),
    brand: pick(p.get('b'), Object.keys(BRANDS) as BrandId[], 'base'),
    volume: pick(p.get('v'), VOLUMES, 'mid'),
    tone: pick(p.get('t'), TONES, 'auto'),
    hints: p.get('hints') !== '0',
    vhead: pick(p.get('h'), VHEADS, 'card'),
  }
}
