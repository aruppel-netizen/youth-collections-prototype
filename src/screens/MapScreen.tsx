/** Карта. Концепт C: кнопка «Вайб района» → слои окружения; подходящие пины подсвечены. */
import { useEffect, useState } from 'react'
import { MAP_LAYERS, THEMES } from '../data/themes'
import { useStore } from '../state/store'
import { TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { MapView } from '../components/MapView'
import { rub } from '../components/ListingCard'
import { Glyph, ProofBadge, themesLabel } from '../components/ThemeUI'
import { ProdHeader } from '../prod/ProdHeader'
import { YMap } from '../prod/YMap'
import { loadYmaps, type YApi } from '../prod/ymaps'

export function MapScreen() {
  const { s, d, isOn, hint, active, score, listings, tone, place, look } = useStore()
  // undefined — грузим, null — не загрузились (SVG-фолбэк)
  const [api, setApi] = useState<YApi | null | undefined>(undefined)
  useEffect(() => { let on = true; loadYmaps().then((a) => on && setApi(a)); return () => { on = false } }, [])
  const pinL = s.pin ? listings.find((l) => l.id === s.pin) : undefined
  const fitN = listings.filter((l) => score(l) > 0).length
  const familyTitle = 'Вайб района'

  return (
    <>
      <div className="screen" style={{ overflow: 'hidden' }}>
        <div className="map">{api ? <YMap api={api} /> : <MapView />}</div>
        <div className="mtop"><ProdHeader title={`Снять · ${place}`} chips={[['Снять надолго', true], ['Квартира, студия', true], ['до 75 000 ₽', true]]}
          onSearch={() => d({ type: 'nav', screen: 'search' })} onFilters={() => d({ type: 'nav', screen: 'filters' })} filtersHint={hint('D')} /></div>

        {s.layers.length > 0 && (
          <div className="legend">{s.layers.map((t) => <span key={t}><i style={{ background: THEMES[t].color }} />{THEMES[t].layer}</span>)}</div>
        )}
        {isOn('C') && (
          <button className={`vibe${s.layers.length ? '' : hint('C')}`} aria-pressed={s.layers.length > 0} onClick={() => d({ type: 'layerSheet' })}>
            <Icon name="layers" size={18} />{familyTitle}{s.layers.length ? ` · ${s.layers.length}` : ''}
          </button>
        )}

        {s.layerSheet && isOn('C') ? (
          <div className="sheet" role="dialog" aria-label="Слои района">
            <div className="grab" />
            <b className="sheet-title">{familyTitle}</b>
            <p className="sheet-sub">Слой подсвечивает окружение и поднимает объявления рядом</p>
            {MAP_LAYERS.map((t) => (
              <button key={t} className="lay" aria-pressed={s.layers.includes(t)} onClick={() => d({ type: 'toggleLayer', id: t })}>
                <span className={`laymark fill-${look.chipFill}`}><Glyph id={t} fill={look.chipFill} size={34} /></span>
                <span className="tx">{THEMES[t].layer}<small>{listings.filter((l) => l.themes[t]).length} объявлений рядом · тема {themesLabel([t], tone)}</small></span>
                <span className="sw" />
              </button>
            ))}
            <button className="btn p wide" style={{ marginTop: 12 }} onClick={() => d({ type: 'layerSheet', open: false })}>Готово</button>
          </div>
        ) : pinL ? (
          <button className="mini" onClick={() => d({ type: 'open', id: pinL.id })}>
            <div className="ph" style={{ backgroundImage: `url(${pinL.photo})` }} />
            <div>
              <div className="price sm">{rub(pinL.price)} ₽/мес.</div>
              <div className="params xs">{pinL.rooms} · {pinL.area} м² · {pinL.floor}</div>
              <div className="metro xs"><span className="m">М</span>{pinL.metro} · {pinL.min} мин.</div>
              <div className="proofs">{active.map((t) => <ProofBadge key={t} id={t} proof={pinL.themes[t]} />)}</div>
            </div>
          </button>
        ) : (
          <div className="sheet">
            <div className="grab" />
            <b>{active.length ? `${fitN} подходят под ${themesLabel(active, tone)}` : '1 240 объявлений'}</b>
            <div className="sheet-sub">{active.length ? 'Остальные — серыми точками' : 'Нажмите на цену, чтобы открыть'}</div>
          </div>
        )}
      </div>
      {!pinL && !s.layerSheet && <button className="mapbtn on-map" onClick={() => d({ type: 'nav', screen: 'results' })}><Icon name="list" />Список</button>}
      <TabBar />
    </>
  )
}
