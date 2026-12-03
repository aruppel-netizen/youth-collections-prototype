/**
 * Поиск по прод-макету (158:17227). Концепт A: один типс «Подборка по вайбу» — только для «Снять надолго».
 * Типс ведёт в отдельную выдачу-подборку (VibeScreen) со своей ссылкой; обычный поиск и выдача не меняются.
 * Образный запрос («у парка») сразу выбирает вайб подборки.
 */
import { useEffect, useRef, useState } from 'react'
import { FREE_TEXT, THEMES, type ThemeId } from '../data/themes'
import { COVER } from '../data/collections'
import { HISTORY, PLACES, PLACE_GEN } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'

const DEALS = ['Купить', 'Снять надолго', 'Снять посуточно'] as const

export function SearchScreen() {
  const { s, d, isOn, hint, tone } = useStore()
  const [deal, setDeal] = useState<(typeof DEALS)[number]>('Снять надолго')
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => ref.current?.focus(), [])
  const q = s.query.trim()
  const ql = q.toLowerCase()
  const places = q ? PLACES.filter((p) => p.toLowerCase().startsWith(ql.slice(0, Math.max(3, Math.min(ql.length, 5)))) || ql.includes(p.toLowerCase().slice(0, 5))) : []
  const free = q ? [...new Set(FREE_TEXT.filter(([re]) => re.test(q)).map(([, t]) => t))] : []
  const go = (place?: string, theme?: ThemeId) => d({ type: 'go', place, theme })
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
      {!q && <div className="pse-chips">{DEALS.map((x) => <button key={x} aria-pressed={deal === x} onClick={() => setDeal(x)}>{x}</button>)}</div>}
      {/* A: один типс и только в аренде надолго — другие сегменты его не видят */}
      {isOn('A') && deal === 'Снять надолго' && (
        <button type="button" className={`pse-vibe${hint('A')}`} onClick={() => d({ type: 'openVibe', place: places[0], theme: free[0] })}>
          <span className="pse-vibe-stack" aria-hidden="true">{(['life', 'park', 'water'] as ThemeId[]).map((t) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})` }} />)}</span>
          <span className="tx">{free[0] ? `Подборка «${themeName(THEMES[free[0]], tone)}»` : 'Подборка по вайбу'}{places[0] && ` у ${PLACE_GEN[places[0]]}`}<small>Квартиры по образу жизни · можно поделиться</small></span>
          <img src="./prod/chevron-right16.svg" width={16} height={16} alt="" />
        </button>
      )}

      {!q && HISTORY.map(([i, t]) => (
        <button key={t} className="pse-row" onClick={() => d({ type: 'query', value: t })}>
          <span className="ico"><img src={i === 'clock' ? './prod/clock16.svg' : './prod/search16-gray.svg'} width={16} height={16} alt="" /></span><span className="tx">{t}</span>
        </button>
      ))}

      {places.map((p) => <button key={p} className="pse-row" onClick={() => go(p)}><span className="ico"><img src="./prod/metro-moscow16.svg" width={16} height={16} alt="" /></span><span className="tx">м. {p}<span className="sm">Метро · Москва</span></span></button>)}

      {q && !places.length && <button className="pse-row" onClick={() => go()}><span className="ico"><img src="./prod/search16-gray.svg" width={16} height={16} alt="" /></span><span className="tx">Искать «{q}»</span></button>}
    </div>
  )
}
