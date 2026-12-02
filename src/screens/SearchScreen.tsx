/** Поиск. Концепт A: при вводе места — темы «Жить у …»; при образном запросе — тема напрямую. */
import { useEffect, useRef } from 'react'
import { FREE_TEXT, THEMES, type ThemeId } from '../data/themes'
import { HISTORY, PLACES, PLACE_GEN } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Icon } from '../components/Icon'
import { ThemeCover } from '../components/Art'
import { Glyph, ThemeMark } from '../components/ThemeUI'

export function SearchScreen() {
  const { s, d, isOn, hint, brand, tone, look } = useStore()
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => ref.current?.focus(), [])
  const q = s.query.trim()
  const ql = q.toLowerCase()
  const places = q ? PLACES.filter((p) => p.toLowerCase().startsWith(ql.slice(0, Math.max(3, Math.min(ql.length, 5)))) || ql.includes(p.toLowerCase().slice(0, 5))) : []
  const free = q ? [...new Set(FREE_TEXT.filter(([re]) => re.test(q)).map(([, t]) => t))] : []
  const go = (place?: string, theme?: ThemeId) => d({ type: 'go', place, theme })
  // Пиктограмма темы в подсказке: «тихо» — цветная иконка, «средне» — в кружке, «громко» — плашка цвета темы
  const SugMark = ({ id }: { id: ThemeId }) => (look.chipFill === 'none'
    ? <span className="sico"><Glyph id={id} fill="none" size={24} /></span>
    : look.cover === 'full' ? <span className="scover"><ThemeCover id={id} /></span>
    : <ThemeMark id={id} size={32} />)

  return (
    <div className="screen full">
      <div className="psearch">
        <button className="pback" aria-label="Назад" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./rent/chevron-left16.svg" width={20} height={20} alt="" /></button>
        <label className="pfield"><img src="./rent/search16.svg" width={16} height={16} alt="" />
          <input ref={ref} value={s.query} placeholder="Город, метро, район, ЖК или «у парка»" autoComplete="off"
            onChange={(e) => d({ type: 'query', value: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && go()} />
          {s.query && <button className="pclear" aria-label="Очистить" onClick={() => d({ type: 'query', value: '' })}><img src="./rent/clear16.svg" width={16} height={16} alt="" /></button>}
        </label>
      </div>

      {!q && <>
        <div className="sgroup">Попробуйте: «Савёловская» или «снять у парка»</div>
        <div className="qchips">{['Савёловская', 'Снять у парка', 'Рядом с вузом'].map((x) => <button key={x} onClick={() => d({ type: 'query', value: x })}>{x}</button>)}</div>
        <div className="sgroup">Недавние</div>
        {HISTORY.map(([i, t]) => <button key={t} className="sug" onClick={() => d({ type: 'query', value: t })}><Icon name={i} /><span>{t}</span></button>)}
      </>}

      {places.map((p) => <button key={p} className="sug" onClick={() => go(p)}><img className="sico" src="./rent/metro-msk16.svg" width={20} height={20} alt="" /><span>м. {p}<span className="sm">Метро · Москва</span></span></button>)}

      {isOn('A') && places.length > 0 && <>
        <div className="sgroup">{brand.family}: жить у {PLACE_GEN[places[0]]} <span className="new">Новое</span></div>
        {(['park', 'near', 'life', 'study'] as ThemeId[]).map((t) => (
          <button key={t} className={`sug tsug fill-${look.chipFill}${t === 'park' ? hint('A') : ''}`} onClick={() => go(places[0], t)} style={{ ['--tc' as string]: THEMES[t].color }}>
            <SugMark id={t} />
            <span>{places[0]} · {themeName(THEMES[t], tone).toLowerCase()}<span className="sm">{Math.round(THEMES[t].total / 4)} объявлений · аренда надолго</span></span>
            {look.chipFill === 'solid' && <span className="ttag">тема</span>}
          </button>
        ))}
      </>}

      {isOn('A') && free.length > 0 && <>
        <div className="sgroup">Похоже на образ жизни <span className="new">Новое</span></div>
        {free.map((t) => (
          <button key={t} className={`sug tsug fill-${look.chipFill}${hint('A')}`} onClick={() => go(undefined, t)} style={{ ['--tc' as string]: THEMES[t].color }}>
            <SugMark id={t} />
            <span>Тема «{themeName(THEMES[t], tone)}»<span className="sm">{THEMES[t].total} объявлений в Москве · остальное не скрываем</span></span>
          </button>
        ))}
      </>}

      {q && !places.length && !free.length && <button className="sug" onClick={() => go()}><Icon name="search" /><span>Искать «{q}»</span></button>}
    </div>
  )
}
