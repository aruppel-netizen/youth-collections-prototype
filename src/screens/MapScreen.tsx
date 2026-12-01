/** Карта. Концепт C: кнопка «Вайб района» → слои окружения; подходящие пины подсвечены. */
import { MAP_LAYERS, THEMES } from '../data/themes'
import { useStore } from '../state/store'
import { FilterRow, SearchBar, TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { MapView } from '../components/MapView'
import { Room } from '../components/Art'
import { rub } from '../components/ListingCard'
import { ProofBadge, ThemeMark, themesLabel } from '../components/ThemeUI'

export function MapScreen() {
  const { s, d, isOn, hint, active, score, listings, brand } = useStore()
  const pinL = s.pin ? listings.find((l) => l.id === s.pin) : undefined
  const fitN = listings.filter((l) => score(l) > 0).length
  const familyTitle = 'Вайб района'

  return (
    <>
      <div className="screen" style={{ overflow: 'hidden' }}>
        <div className="map"><MapView /></div>
        <div className="mtop"><SearchBar save={false} /><FilterRow /></div>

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
                <ThemeMark id={t} size={34} />
                <span className="tx">{THEMES[t].layer}<small>{listings.filter((l) => l.themes[t]).length} объявлений рядом · тема {themesLabel([t], brand)}</small></span>
                <span className="sw" />
              </button>
            ))}
            <button className="btn p wide" style={{ marginTop: 12 }} onClick={() => d({ type: 'layerSheet', open: false })}>Готово</button>
          </div>
        ) : pinL ? (
          <button className="mini" onClick={() => d({ type: 'open', id: pinL.id })}>
            <div className="ph"><Room pal={pinL.pal} /></div>
            <div>
              <div className="price sm">{rub(pinL.price)} ₽/мес.</div>
              <div className="params xs">{pinL.rooms} · {pinL.area} м² · {pinL.floor}</div>
              <div className="metro xs"><span className="m">М</span>{pinL.metro} · {pinL.min} мин.</div>
              <div className="proofs">{active.filter((t) => pinL.themes[t]).map((t) => <ProofBadge key={t} id={t} proof={pinL.themes[t]!} />)}</div>
            </div>
          </button>
        ) : (
          <div className="sheet">
            <div className="grab" />
            <b>{active.length ? `${fitN} подходят под ${themesLabel(active, brand)}` : '1 240 объявлений'}</b>
            <div className="sheet-sub">{active.length ? 'Остальные — серыми точками' : 'Нажмите на цену, чтобы открыть'}</div>
          </div>
        )}
      </div>
      {!pinL && !s.layerSheet && <button className="mapbtn on-map" onClick={() => d({ type: 'nav', screen: 'results' })}><Icon name="list" />Список</button>}
      <TabBar />
    </>
  )
}
