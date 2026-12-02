import { expect, it } from 'vitest'
import { LISTINGS } from '../data/listings'
import { THEMES } from '../data/themes'
import { listingMarkers, layerShapes } from './markers'

it('без темы — все объявления пинами-ценами без цвета', () => {
  const m = listingMarkers(LISTINGS, [], null)
  expect(m).toHaveLength(LISTINGS.length)
  expect(m.every((x) => x.kind === 'pin' && x.bg === null)).toBe(true)
  expect(m[0].label).toBe(`${Math.round(LISTINGS[0].price / 1000)} тыс.`)
})

it('с темой — подходящие пины цветом темы, остальные серыми точками', () => {
  const m = listingMarkers(LISTINGS, ['park'], null)
  const fit = LISTINGS.filter((l) => l.themes.park)
  expect(m.filter((x) => x.kind === 'pin').map((x) => x.id)).toEqual(fit.map((l) => l.id))
  expect(m.filter((x) => x.kind === 'pin').every((x) => x.bg === THEMES.park.color)).toBe(true)
  expect(m.filter((x) => x.kind === 'dot')).toHaveLength(LISTINGS.length - fit.length)
})

it('выбранный пин — тёмный, без цвета темы', () => {
  const l = LISTINGS.find((x) => x.themes.park)!
  const sel = listingMarkers(LISTINGS, ['park'], l.id).find((x) => x.id === l.id)!
  expect(sel).toMatchObject({ kind: 'pin', selected: true, bg: null })
})

it('слой «Парки» — полигоны цветом темы с прозрачностью по громкости', () => {
  const quiet = layerShapes(['park'], 'quiet'), loud = layerShapes(['park'], 'loud')
  expect(quiet.polygons.length).toBeGreaterThan(0)
  expect(quiet.polygons[0].color).toBe(THEMES.park.color)
  expect(quiet.polygons[0].opacity).toBeLessThan(loud.polygons[0].opacity)
  expect(layerShapes([], 'mid')).toEqual({ polygons: [], points: [] })
})
