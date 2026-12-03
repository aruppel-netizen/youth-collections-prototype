import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import type { ConceptId, ScreenId } from '../concepts/registry'
import { CONCEPTS, conceptOn } from '../concepts/registry'
import type { BrandId } from '../brand/brands'
import { BRANDS } from '../brand/brands'
import type { ThemeId } from '../data/themes'
import { THEMES } from '../data/themes'
import { LISTINGS, PLACES, type Listing } from '../data/listings'
import { look, resolveTone, type ToneMode, type Volume } from '../brand/look'
import { parseParams, type VHead } from './url'

export interface State {
  concept: ConceptId
  brand: BrandId
  screen: ScreenId
  query: string
  scenario: 'broad' | 'empty'
  themes: ThemeId[]
  layers: ThemeId[]
  layerSheet: boolean
  pin: number | null
  open: number | null
  back: ScreenId
  follow: ThemeId[]
  filterThemes: ThemeId[]
  seen: number[]
  toast: string | null
  /** Тема пуша «Следить»: тост рисуется как превью пуша */
  push: ThemeId | null
  hints: boolean
  volume: Volume
  tone: ToneMode
  vhead: VHead
  /** Открытая шторка выдачи: темы (R1), сортировка (R2) или подборки (U) */
  sheet: 'themes' | 'sort' | 'collections' | 'shareCol' | null
  sort: 'default' | 'life'
  /** Сохранённые в избранное объявления (сигнал для I2) */
  saved: number[]
  /** Темы, на которые ответили «Не важно» */
  dismissed: ThemeId[]
  /** A: отдельная выдача-подборка по вайбу — своя тема, не смешивается с обычной выдачей */
  vibe: ThemeId
  vibePlace: string
  /** Откуда открыли подборку — туда ведёт «Назад» */
  vibeFrom: ScreenId
}

export type Action =
  | { type: 'concept'; id: ConceptId }
  | { type: 'brand'; id: BrandId }
  | { type: 'scenario'; id: 'search' | 'broad' | 'empty' | 'map' | 'filters' | 'reset' }
  | { type: 'nav'; screen: ScreenId }
  | { type: 'query'; value: string }
  | { type: 'go'; place?: string; theme?: ThemeId }
  | { type: 'toggleTheme'; id: ThemeId }
  | { type: 'pickTheme'; id: ThemeId }
  | { type: 'toggleFilterTheme'; id: ThemeId }
  | { type: 'applyFilters' }
  | { type: 'resetFilters' }
  | { type: 'open'; id: number }
  | { type: 'follow'; ids: ThemeId[] }
  | { type: 'layerSheet'; open?: boolean }
  | { type: 'toggleLayer'; id: ThemeId }
  | { type: 'pin'; id: number | null }
  | { type: 'relax' }
  | { type: 'toast'; text: string | null; theme?: ThemeId }
  | { type: 'hints'; on: boolean }
  | { type: 'volume'; id: Volume }
  | { type: 'tone'; id: ToneMode }
  | { type: 'vhead'; id: VHead }
  | { type: 'sheet'; id: 'themes' | 'sort' | 'collections' | 'shareCol' | null }
  | { type: 'openCollection'; ids: ThemeId[] }
  | { type: 'openVibe'; place?: string; theme?: ThemeId }
  | { type: 'vibe'; id: ThemeId }
  | { type: 'sort'; id: 'default' | 'life' }
  | { type: 'removeTheme'; id: ThemeId }
  | { type: 'save'; id: number }
  | { type: 'dismiss'; id: ThemeId }
  | { type: 'mapLayers'; ids: ThemeId[] }

const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v])

export const fresh = (concept: ConceptId, brand: BrandId, hints = true, volume: Volume = 'mid', tone: ToneMode = 'auto', vhead: VHead = 'card'): State => ({
  concept, brand, hints, volume, tone, vhead, sheet: null, sort: 'default', saved: [], dismissed: [], vibe: 'park', vibePlace: 'Савёловская', vibeFrom: 'search', screen: CONCEPTS[concept].start, query: '', scenario: 'broad', themes: [],
  layers: [], layerSheet: false, pin: null, open: null, back: 'results', follow: [], filterThemes: [], seen: [], toast: null, push: null,
})

export function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'concept': return fresh(a.id, s.brand, s.hints, s.volume, s.tone, s.vhead)
    case 'brand': return { ...s, brand: a.id }
    case 'scenario': {
      const base = { ...s, pin: null, layerSheet: false, toast: null }
      if (a.id === 'reset') return fresh(s.concept, s.brand, s.hints, s.volume, s.tone, s.vhead)
      if (a.id === 'search') return { ...base, screen: 'search', query: '' }
      if (a.id === 'broad') return { ...base, screen: 'results', scenario: 'broad', themes: [] }
      if (a.id === 'empty') return { ...base, screen: 'results', scenario: 'empty', themes: [] }
      return { ...base, screen: a.id }
    }
    case 'nav': return { ...s, screen: a.screen, layerSheet: false, pin: a.screen === 'map' ? null : s.pin }
    case 'query': return { ...s, query: a.value }
    case 'go': return { ...s, query: a.place ?? s.query, scenario: 'broad', themes: a.theme ? [a.theme] : [], pin: null, screen: 'results' }
    case 'toggleTheme': return { ...s, themes: toggle(s.themes, a.id) }
    case 'pickTheme': return { ...s, themes: [a.id], scenario: 'broad', screen: 'results' }
    case 'toggleFilterTheme': return { ...s, filterThemes: toggle(s.filterThemes, a.id) }
    case 'applyFilters': return { ...s, themes: [...s.filterThemes], scenario: 'broad', screen: 'results' }
    case 'resetFilters': return { ...s, filterThemes: [] }
    case 'open': return { ...s, back: s.screen, open: a.id, seen: s.seen.includes(a.id) ? s.seen : [...s.seen, a.id], screen: 'card' }
    case 'follow': {
      const all = a.ids.every((x) => s.follow.includes(x))
      return { ...s, follow: all ? s.follow.filter((x) => !a.ids.includes(x)) : [...new Set([...s.follow, ...a.ids])] }
    }
    case 'layerSheet': return { ...s, layerSheet: a.open ?? !s.layerSheet, pin: null }
    case 'toggleLayer': return { ...s, layers: toggle(s.layers, a.id) }
    case 'pin': return { ...s, pin: a.id, layerSheet: false }
    case 'relax': return { ...s, scenario: 'broad', themes: ['park'] }
    case 'toast': return { ...s, toast: a.text, push: a.text ? a.theme ?? null : null }
    case 'hints': return { ...s, hints: a.on }
    case 'volume': return { ...s, volume: a.id }
    case 'tone': return { ...s, tone: a.id }
    case 'vhead': return { ...s, vhead: a.id }
    case 'sheet': return { ...s, sheet: a.id }
    case 'sort': return { ...s, sort: a.id, themes: a.id === 'default' ? [] : s.themes }
    case 'save': return { ...s, saved: toggle(s.saved, a.id) }
    case 'dismiss': return { ...s, dismissed: [...new Set([...s.dismissed, a.id])] }
    case 'openVibe': return { ...s, screen: 'vibe', vibe: a.theme ?? s.vibe, vibePlace: a.place ?? s.vibePlace, vibeFrom: s.screen === 'vibe' ? s.vibeFrom : s.screen, pin: null }
    case 'vibe': return { ...s, vibe: a.id }
    case 'openCollection': return { ...s, themes: [...a.ids], scenario: 'broad', screen: 'results', pin: null, layerSheet: false }
    case 'mapLayers': return { ...s, layers: a.ids, screen: 'map', pin: null, layerSheet: false }
    case 'removeTheme': return { ...s, themes: s.themes.filter((t) => t !== a.id), filterThemes: s.filterThemes.filter((t) => t !== a.id) }
  }
}

/** Ссылка вида ?c=B&b=sticker открывает нужный концепт и бренд — удобно для UX-теста */
function fromUrl(): State {
  const p = parseParams(location.search)
  return fresh(p.concept, p.brand, p.hints, p.volume, p.tone, p.vhead)
}

const Ctx = createContext<{ s: State; d: React.Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [s, d] = useReducer(reducer, undefined, fromUrl)
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    p.set('c', s.concept); p.set('b', s.brand); p.set('v', s.volume); p.set('t', s.tone); p.set('h', s.vhead)
    history.replaceState(null, '', `?${p}`)
  }, [s.concept, s.brand, s.volume, s.tone, s.vhead])
  useEffect(() => {
    if (!s.toast) return
    const t = setTimeout(() => d({ type: 'toast', text: null }), 2600)
    return () => clearTimeout(t)
  }, [s.toast])
  return <Ctx.Provider value={{ s, d }}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore вне StoreProvider')
  const { s } = v
  /** Включена ли точка входа в текущем концепте */
  const isOn = (c: ConceptId) => conceptOn(s.concept, c)
  /** Подсвечивать ли точку входа (для модератора теста) */
  const hint = (c: ConceptId) => (s.hints && s.concept === c ? ' hint' : '')
  /** Активные темы: выбранные + слои карты (на экране карты) */
  const active: ThemeId[] = [...new Set([...s.themes, ...(s.screen === 'map' || s.screen === 'card' ? s.layers.filter((l) => THEMES[l]) : [])])]
  const score = (l: Listing) => active.filter((t) => l.themes[t]).length
  const place = PLACES.find((p) => s.query.toLowerCase().includes(p.toLowerCase().slice(0, 5))) ?? 'Савёловская'
  const brand = BRANDS[s.brand]
  const lk = look(s.brand, s.volume)
  return { ...v, isOn, hint, active, score, place, brand, look: lk, tone: resolveTone(s.tone, brand), listings: LISTINGS }
}
