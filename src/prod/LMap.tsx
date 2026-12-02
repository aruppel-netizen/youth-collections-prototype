/**
 * Карта на Leaflet с подложкой OpenStreetMap (без ключа, приглушена под карты Циана). Вид пинов — как в «Слоях карты»:
 * пины-цены, подходящие — цветом темы, остальные — серыми точками; слои «Вайб района» цветом темы.
 */
import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useStore } from '../state/store'
import { layerShapes, listingMarkers } from './markers'

const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const ATTR = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

export function LMap() {
  const { s, d, active, listings } = useStore()
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<L.Map | null>(null)
  const group = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!box.current) return
    const m = L.map(box.current, { zoomControl: false, attributionControl: true })
    L.tileLayer(TILES, { attribution: ATTR, maxZoom: 19, className: 'osm-tiles' }).addTo(m)
    m.attributionControl.setPrefix(false)
    // Все объявления в кадре: сверху шапка, снизу шторка
    m.fitBounds(L.latLngBounds(listings.map((l) => [l.lat, l.lng])), { paddingTopLeft: [30, 150], paddingBottomRight: [30, 150] })
    group.current = L.layerGroup().addTo(m)
    map.current = m
    return () => { m.remove(); map.current = null; group.current = null }
  }, [listings])

  useEffect(() => {
    const g = group.current
    if (!g) return
    g.clearLayers()
    const { polygons, points } = layerShapes(s.layers, s.volume)
    polygons.forEach((p) => L.polygon(p.points, { color: p.color, weight: 2, opacity: 0.9, fillColor: p.color, fillOpacity: p.opacity }).addTo(g))
    points.forEach((p) => L.marker(p.at, { interactive: false, icon: L.divIcon({ className: '', html: `<div class="ydot" style="background:${p.color}"></div>`, iconSize: [0, 0] }) }).addTo(g))
    for (const mk of listingMarkers(listings, active, s.pin)) {
      if (mk.kind === 'dot') {
        L.marker([mk.lat, mk.lng], { interactive: false, zIndexOffset: -100, icon: L.divIcon({ className: '', html: '<div class="ydot dim" style="background:#8a94ab"></div>', iconSize: [0, 0] }) }).addTo(g)
        continue
      }
      const style = mk.bg ? ` style="background:${mk.bg};border-color:${mk.bg};color:#fff"` : ''
      const icon = L.divIcon({ className: '', html: `<div class="ypin${mk.selected ? ' sel' : ''}"><span class="bb"${style}>${mk.label}</span></div>`, iconSize: [0, 0] })
      L.marker([mk.lat, mk.lng], { icon, zIndexOffset: mk.selected ? 400 : 200 }).on('click', () => d({ type: 'pin', id: mk.id })).addTo(g)
    }
  }, [s.layers, s.volume, s.pin, active.join(), listings]) // eslint-disable-line react-hooks/exhaustive-deps

  // Выбранный пин — над мини-карточкой, чтобы он и его заряд были видны
  useEffect(() => {
    const m = map.current
    const l = listings.find((x) => x.id === s.pin)
    if (!m || !l) return
    const pt = m.latLngToContainerPoint([l.lat, l.lng])
    m.panBy([pt.x - m.getSize().x / 2, pt.y - 225], { animate: true })
  }, [s.pin, listings])

  return <div ref={box} className="ymap" />
}
