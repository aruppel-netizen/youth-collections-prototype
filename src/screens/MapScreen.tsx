/** Карта. Концепт C: кнопка «Вайб района» → слои окружения; подходящие пины подсвечены. */
import { MAP_LAYERS, THEMES } from '../data/themes'
import { useStore } from '../state/store'
import { TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { rub } from '../components/ListingCard'
import { Glyph, ProofBadge, themesLabel } from '../components/ThemeUI'
import { ProdHeader } from '../prod/ProdHeader'
import { LMap } from '../prod/LMap'

export function MapScreen() {
  const { s, d, isOn, hint, active, score, listings, tone, place, look } = useStore()
  const pinL = s.pin ? listings.find((l) => l.id === s.pin) : undefined
  const fitN = listings.filter((l) => score(l) > 0).length
  const familyTitle = 'Вайб района'

  return (
    <>
      <div className="screen" style={{ overflow: 'hidden' }}>
        <div className="map"><LMap /></div>
        <div className="mtop"><ProdHeader title={`Снять · ${place}`} chips={[['Снять', true], ['Студия, 1-комн.', true], ['до 75 000 ₽', true], ['Площадь', false], ['Этаж', false]]}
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
          <div className="pmini" role="button" tabIndex={0} onClick={() => d({ type: 'open', id: pinL.id })}>
            <div className="pmini-gal" style={{ backgroundImage: `url(${pinL.photo})` }}>
              <img className="pmini-pager" src="./prod/paginator.svg" width={50} height={8} alt="" />
              <button type="button" className="pmini-fav" aria-label="В избранное" onClick={(e) => e.stopPropagation()}><img src="./prod/heart-off16.svg" width={16} height={16} alt="" /></button>
            </div>
            <div className="pmini-body">
              <div className="pmini-info">
                <div className="pmini-price">{rub(pinL.price)} ₽/мес.</div>
                <div className="pmini-params">{pinL.rooms === 'Студия' ? 'Студия' : `${pinL.rooms} кв.`} ･ {pinL.area} м² ･ {pinL.floor} эт.</div>
                <div className="pmini-addr">{pinL.addr}</div>
                <div className="pmini-tr"><img src="./prod/metro-moscow16.svg" width={16} height={16} alt="" />{pinL.metro}<span>{pinL.min} мин.</span></div>
                {active.some((t) => pinL.themes[t]) && <div className="pmini-badges">{active.map((t) => <ProofBadge key={t} id={t} proof={pinL.themes[t]} />)}</div>}
              </div>
              <div className="pmini-btns">
                <button type="button" className="primary" aria-label="Написать" onClick={(e) => e.stopPropagation()}><img src="./prod/message16-blue.svg" width={16} height={16} alt="" /></button>
                <button type="button" className="secondary" aria-label="Позвонить" onClick={(e) => e.stopPropagation()}><img src="./prod/phone16-white.svg" width={16} height={16} alt="" /></button>
              </div>
            </div>
          </div>
        ) : (
          <div className="sheet psheet">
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
