/** Что рисуем на карте: пины-цены, серые точки неподходящих, зоны и точки слоёв «Вайб района». */
import type { Listing } from '../data/listings'
import { LAYER_GEO, THEMES, type ThemeId } from '../data/themes'
import { pinColor } from '../data/pinColor'
import type { Volume } from '../brand/look'

export interface ListingMarker {
  id: number
  lat: number
  lng: number
  kind: 'pin' | 'dot'
  label: string
  /** Цвет темы для подходящего пина; null — обычный белый пин */
  bg: string | null
  selected: boolean
}

export function listingMarkers(listings: Listing[], active: ThemeId[], pin: number | null): ListingMarker[] {
  return listings.map((l) => {
    const bg = pinColor(l, active)
    const match = active.length === 0 || bg !== null
    const selected = match && pin === l.id
    return { id: l.id, lat: l.lat, lng: l.lng, kind: match ? 'pin' : 'dot', label: `${Math.round(l.price / 1000)} тыс.`, bg: selected ? null : bg, selected }
  })
}

const FILL: Record<Volume, number> = { quiet: 0.25, mid: 0.4, loud: 0.55 }

export function layerShapes(layers: ThemeId[], volume: Volume) {
  const polygons: { color: string; opacity: number; points: [number, number][] }[] = []
  const points: { color: string; at: [number, number] }[] = []
  for (const id of layers) {
    const g = LAYER_GEO[id], color = THEMES[id].color
    g?.polygons?.forEach((p) => polygons.push({ color, opacity: FILL[volume], points: p }))
    g?.points?.forEach((at) => points.push({ color, at }))
  }
  return { polygons, points }
}
