/**
 * Карта на Яндекс Картах (вид пинов — из «Слоёв карты»): пины-цены, слои «Вайб района» цветом темы.
 * Прозрачность заливки слоя зависит от громкости бренда.
 */
import { useEffect, useRef } from 'react'
import { LAYER_GEO, THEMES } from '../data/themes'
import { useStore } from '../state/store'
import type { YApi } from './ymaps'
import { pinColor } from '../data/pinColor'

const CENTER: [number, number] = [55.8008, 37.5862]
const FILL: Record<string, number> = { quiet: 0.25, mid: 0.4, loud: 0.55 }

export function YMap({ api }: { api: YApi }) {
  const { s, d, active, score, listings } = useStore()
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<YApi>(null)
  const layouts = useRef<{ pin: YApi; dot: YApi } | null>(null)
  const objs = useRef<YApi>(null)

  useEffect(() => {
    if (!box.current || map.current) return
    map.current = new api.Map(box.current, { center: CENTER, zoom: 14, controls: [] }, { suppressMapOpenBlock: true })
    layouts.current = {
      pin: api.templateLayoutFactory.createClass('<div class="ypin $[properties.cls]"><span class="bb" style="$[properties.style]">$[properties.label]</span></div>'),
      dot: api.templateLayoutFactory.createClass('<div class="ydot $[properties.cls]" style="background:$[properties.color]"></div>'),
    }
    objs.current = new api.GeoObjectCollection()
    map.current.geoObjects.add(objs.current)
    // Все объявления в кадре: сверху шапка, снизу шторка
    const lats = listings.map((l) => l.lat), lngs = listings.map((l) => l.lng)
    map.current.setBounds([[Math.min(...lats), Math.min(...lngs)], [Math.max(...lats), Math.max(...lngs)]], { zoomMargin: [150, 40, 150, 40] })
    return () => { map.current?.destroy(); map.current = null }
  }, [api])

  useEffect(() => {
    const col = objs.current, L = layouts.current
    if (!col || !L) return
    col.removeAll()
    const op = FILL[s.volume]
    for (const id of s.layers) {
      const g = LAYER_GEO[id], color = THEMES[id].color
      g?.polygons?.forEach((poly) => col.add(new api.Polygon([poly], {}, { fillColor: color, fillOpacity: op, strokeColor: color, strokeOpacity: 0.9, strokeWidth: 2 })))
      g?.points?.forEach((pt) => col.add(new api.Placemark(pt, { color, cls: 'layer' }, { iconLayout: L.dot, iconShape: { type: 'Circle', coordinates: [0, 0], radius: 7 } })))
    }
    for (const l of listings) {
      const match = active.length ? score(l) > 0 : true
      if (!match) {
        col.add(new api.Placemark([l.lat, l.lng], { color: '#8a94ab', cls: 'dim' }, { iconLayout: L.dot, iconShape: { type: 'Circle', coordinates: [0, 0], radius: 6 }, zIndex: 100 }))
        continue
      }
      const sel = s.pin === l.id, bg = pinColor(l, active)
      // Подходящий пин — цвет темы (бренд), выбранный — тёмный; синий оставляем действиям
      const style = !sel && bg ? `background:${bg};border-color:${bg};color:#fff` : ''
      const pm = new api.Placemark([l.lat, l.lng], { label: `${Math.round(l.price / 1000)} тыс.`, cls: sel ? 'sel' : '', style },
        { iconLayout: L.pin, iconShape: { type: 'Rectangle', coordinates: [[-34, -14], [34, 14]] }, zIndex: s.pin === l.id ? 400 : 300 })
      pm.events.add('click', () => d({ type: 'pin', id: l.id }))
      col.add(pm)
    }
  }, [api, s.layers, s.pin, s.volume, active.join(), listings]) // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={box} className="ymap" />
}
