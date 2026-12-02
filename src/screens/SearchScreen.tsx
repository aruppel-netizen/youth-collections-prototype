/** Поиск. Концепт A: при вводе места — темы «Жить у …»; при образном запросе — тема напрямую. */
import { useEffect, useRef } from 'react'
import { FREE_TEXT, THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { HISTORY, PLACES, PLACE_GEN } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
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
      <div className="pse-head">
        <button className="back" aria-label="Назад" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./prod/arrow-left24.svg" width={24} height={24} alt="" /></button>
        <b>Поиск</b>
      </div>
      <div className="pse-bar">
        <label className="pse-field">
          <input ref={ref} value={s.query} placeholder="Напишите, что вы ищете" autoComplete="off"
            onChange={(e) => d({ type: 'query', value: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && go()} />
          {s.query && <button className="clear" aria-label="Очистить" onClick={() => d({ type: 'query', value: '' })}><img src="./prod/close16.svg" width={16} height={16} alt="" /></button>}
        </label>
        <button className="pse-go" aria-label="Найти" onClick={() => go()}><img src="./prod/search16-white.svg" width={16} height={16} alt="" /></button>
      </div>
      {!q && <div className="pse-chips">{['Купить', 'Снять надолго', 'Снять посуточно'].map((x) => <button key={x} onClick={() => d({ type: 'query', value: x === 'Снять надолго' ? 'Савёловская' : x })}>{x}</button>)}</div>}
      {isOn('A') && (
        <div className={`pse-tips${hint('A')}`} aria-label="Типсы по образу жизни">
          {THEME_ORDER.map((t) => (
            <button key={t} type="button" className={`pse-tip fill-${look.chipFill}`} style={{ ['--tc' as string]: THEMES[t].color }}
              onClick={() => go(places[0], t)}>
              <Glyph id={t} fill="none" size={18} />{places[0] ? `${places[0]} · ${themeName(THEMES[t], tone).toLowerCase()}` : themeName(THEMES[t], tone)}
            </button>
          ))}
        </div>
      )}

      {!q && HISTORY.map(([i, t]) => (
        <button key={t} className="pse-row" onClick={() => d({ type: 'query', value: t })}>
          <span className="ico"><img src={i === 'clock' ? './prod/clock16.svg' : './prod/search16-gray.svg'} width={16} height={16} alt="" /></span><span className="tx">{t}</span>
        </button>
      ))}

      {places.map((p) => <button key={p} className="pse-row" onClick={() => go(p)}><span className="ico"><img src="./prod/metro-moscow16.svg" width={16} height={16} alt="" /></span><span className="tx">м. {p}<span className="sm">Метро · Москва</span></span></button>)}

      {isOn('A') && places.length > 0 && <>
        <div className="pse-group">{brand.family}: жить у {PLACE_GEN[places[0]]} <span className="new">Новое</span></div>
        {(['park', 'near', 'life', 'study'] as ThemeId[]).map((t) => (
          <button key={t} className={`pse-row tsug fill-${look.chipFill}`} onClick={() => go(places[0], t)} style={{ ['--tc' as string]: THEMES[t].color }}>
            <SugMark id={t} />
            <span>{places[0]} · {themeName(THEMES[t], tone).toLowerCase()}<span className="sm">{Math.round(THEMES[t].total / 4)} объявлений · аренда надолго</span></span>
            {look.chipFill === 'solid' && <span className="ttag">тема</span>}
          </button>
        ))}
      </>}

      {isOn('A') && free.length > 0 && <>
        <div className="pse-group">Похоже на образ жизни <span className="new">Новое</span></div>
        {free.map((t) => (
          <button key={t} className={`pse-row tsug fill-${look.chipFill}${hint('A')}`} onClick={() => go(undefined, t)} style={{ ['--tc' as string]: THEMES[t].color }}>
            <SugMark id={t} />
            <span>Тема «{themeName(THEMES[t], tone)}»<span className="sm">{THEMES[t].total} объявлений в Москве · остальное не скрываем</span></span>
          </button>
        ))}
      </>}

      {q && !places.length && !free.length && <button className="pse-row" onClick={() => go()}><span className="ico"><img src="./prod/search16-gray.svg" width={16} height={16} alt="" /></span><span className="tx">Искать «{q}»</span></button>}
    </div>
  )
}
