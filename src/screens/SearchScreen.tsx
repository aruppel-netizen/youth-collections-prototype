/**
 * Поиск по прод-макету (158:17227). A: после базовых типсов — типс «Подборки по вайбу», только для «Снять надолго».
 * A2: та же подборка, но строкой-саджестом в подсказках (при пустом запросе — над историей, при вводе — под местами).
 * Тап → ряд типсов превращается в вайбы → тап по вайбу → отдельная выдача-подборка (VibeScreen) со своей ссылкой.
 * Обычный поиск и выдача не меняются. Образный запрос («у парка») подсвечивает подходящий вайб.
 */
import { useEffect, useRef, useState } from 'react'
import { FREE_TEXT, THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { COVER } from '../data/collections'
import { HISTORY, PLACES, PLACE_GEN } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'

const DEALS = ['Купить', 'Снять надолго', 'Снять посуточно'] as const


export function SearchScreen() {
  const { s, d, isOn, hint, tone } = useStore()
  const [deal, setDeal] = useState<(typeof DEALS)[number]>('Снять надолго')
  const [vibeOpen, setVibeOpen] = useState(false)
  const showVibe = isOn('A') && deal === 'Снять надолго'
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
      {/* Базовые типсы как в проде: «Купить / Снять надолго / Снять посуточно».
          A: после них — типс «Подборки по вайбу», только в аренде надолго (другие сегменты его не видят).
          Тап → ряд превращается в вайбы → тап по вайбу → отдельная выдача-подборка, которой можно поделиться. */}
      {vibeOpen ? (
        <div className="pse-tiprow vibes" aria-label="Выберите вайб">
          <button className="vback" aria-label="Назад к типсам" onClick={() => setVibeOpen(false)}><img src="./prod/arrow-left24.svg" width={16} height={16} alt="" /></button>
          {THEME_ORDER.map((t) => (
            <button key={t} className={`vchip${t === free[0] ? ' sug' : ''}`} style={{ ['--tc' as string]: THEMES[t].color }} onClick={() => d({ type: 'openVibe', place: places[0], theme: t })}>
              <i style={{ backgroundImage: `url(${COVER[t]})` }} aria-hidden="true" />{themeName(THEMES[t], tone)}
            </button>
          ))}
        </div>
      ) : (showVibe || !q) && (
        <div className="pse-chips">
          {!q && DEALS.map((x) => <button key={x} aria-pressed={deal === x} onClick={() => setDeal(x)}>{x}</button>)}
          {showVibe && (
            <button className={`vtip${hint('A')}`} onClick={() => setVibeOpen(true)}>
              <span className="vtip-stack" aria-hidden="true">{(['life', 'park', 'water'] as ThemeId[]).map((t) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})` }} />)}</span>
              Подборки по вайбу
            </button>
          )}
        </div>
      )}
      {isOn('A') && vibeOpen && <p className="pse-vcap">Выберите вайб — откроем подборку квартир{places[0] ? ` у ${PLACE_GEN[places[0]]}` : ''}. Ей можно поделиться, обычный поиск не меняется.</p>}


      {/* A2: подборка как саджест — одна строка в подсказках, только в аренде надолго */}
      {isOn('A2') && !q && deal === 'Снять надолго' && (
        <button className={`pse-row vsug${hint('A2')}`} onClick={() => d({ type: 'openVibe', place: places[0], theme: free[0] })}>
          <span className="vsug-ico" aria-hidden="true">{(['life', 'park', 'water'] as ThemeId[]).map((t) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})` }} />)}</span>
          <span className="tx">{free[0] ? `Подборка «${themeName(THEMES[free[0]], tone)}»` : 'Подборки по вайбу'}{places[0] ? ` у ${PLACE_GEN[places[0]]}` : ''}
            <span className="sm">Квартиры по образу жизни · можно поделиться</span></span>
          <span className="new">Новое</span>
        </button>
      )}
      {!q && HISTORY.map(([i, t]) => (
        <button key={t} className="pse-row" onClick={() => d({ type: 'query', value: t })}>
          <span className="ico"><img src={i === 'clock' ? './prod/clock16.svg' : './prod/search16-gray.svg'} width={16} height={16} alt="" /></span><span className="tx">{t}</span>
        </button>
      ))}

      {places.map((p) => <button key={p} className="pse-row" onClick={() => go(p)}><span className="ico"><img src="./prod/metro-moscow16.svg" width={16} height={16} alt="" /></span><span className="tx">м. {p}<span className="sm">Метро · Москва</span></span></button>)}


      {/* A2: подборка как саджест — одна строка в подсказках, только в аренде надолго */}
      {isOn('A2') && !!q && deal === 'Снять надолго' && (
        <button className={`pse-row vsug${hint('A2')}`} onClick={() => d({ type: 'openVibe', place: places[0], theme: free[0] })}>
          <span className="vsug-ico" aria-hidden="true">{(['life', 'park', 'water'] as ThemeId[]).map((t) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})` }} />)}</span>
          <span className="tx">{free[0] ? `Подборка «${themeName(THEMES[free[0]], tone)}»` : 'Подборки по вайбу'}{places[0] ? ` у ${PLACE_GEN[places[0]]}` : ''}
            <span className="sm">Квартиры по образу жизни · можно поделиться</span></span>
          <span className="new">Новое</span>
        </button>
      )}
      {q && !places.length && <button className="pse-row" onClick={() => go()}><span className="ico"><img src="./prod/search16-gray.svg" width={16} height={16} alt="" /></span><span className="tx">Искать «{q}»</span></button>}
    </div>
  )
}
