/** Выдача. Концепт B: чипсы тем по сигналу, мягкое ранжирование, «Следить», пустая выдача → «Похожее по вайбу». */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { FilterRow, SearchBar, TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { ListingCard, rub } from '../components/ListingCard'
import { ThemeChip, themesLabel } from '../components/ThemeUI'

export function ResultsScreen() {
  const { s, d, isOn, hint, active, score, listings, brand } = useStore()
  const empty = s.scenario === 'empty'
  const sorted = [...listings].sort((a, b) => score(b) - score(a))
  const fit = sorted.filter((l) => score(l) > 0)
  const rest = active.length ? sorted.filter((l) => !score(l)) : sorted
  const total = active.length ? active.reduce((n, t) => n + THEMES[t].total, 0) : BROAD_TOTAL
  const followed = active.length > 0 && active.every((t) => s.follow.includes(t))

  const onFollow = () => {
    d({ type: 'follow', ids: active })
    if (!followed) d({ type: 'toast', text: `Пришлём новые в ${themesLabel(active, brand)} в первые часы после публикации` })
  }

  return (
    <>
      <div className="screen">
        <SearchBar suffix={empty ? ' · студия у парка до 35 тыс.' : ''} />
        <FilterRow />
        <div className="count">{empty ? '0 объявлений' : `${rub(total)} объявлений`}</div>

        {isOn('B') && !empty && (
          <div className={`themes brand-${brand.chip}${active.length ? '' : hint('B')}`}>
            <div className="lbl">{active.length ? `${brand.family}: подходящее выше, остальное ниже` : `${rub(BROAD_TOTAL)} объявлений — уточним по образу жизни?`}</div>
            <div className="tchips">
              {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={s.themes.includes(t)} count={THEMES[t].total} onClick={() => d({ type: 'toggleTheme', id: t })} />)}
            </div>
          </div>
        )}

        {active.length > 0 && !empty && (
          <div className="thead" style={brand.chip !== 'outline' ? { background: `${THEMES[active[0]].color}14` } : undefined}>
            <div className="t"><b>Подходят под {themesLabel(active, brand)}</b>Сначала подходящие, остальные ниже. Новые — в первые часы</div>
            <button className={`follow${hint('B')}`} aria-pressed={followed} onClick={onFollow}><Icon name={followed ? 'check' : 'bell'} size={16} />{followed ? 'Следите' : 'Следить'}</button>
          </div>
        )}

        {empty ? <>
          <div className="empty"><b>Ничего не нашли</b><p>Студия у парка до 35 000 ₽ у Савёловской — таких сейчас нет.</p></div>
          {isOn('B')
            ? <div className={`alt${hint('B')}`}><b>Похожее по вайбу</b><p>«{brand.tone === 'informal' ? THEMES.park.informal : THEMES.park.name}» до 50 000 ₽ — 3 варианта в 15 минутах. Ослабили только цену.</p>
                <button className="btn p wide" onClick={() => d({ type: 'relax' })}>Показать 3 варианта</button></div>
            : <div className="empty"><p>Попробуйте изменить фильтры</p></div>}
        </> : <>
          {active.length > 0 && fit.map((l) => <ListingCard key={l.id} l={l} />)}
          {active.length > 0 && rest.length > 0 && <div className="divider">Остальные {rub(BROAD_TOTAL)} по запросу</div>}
          {rest.map((l) => <ListingCard key={l.id} l={l} />)}
        </>}
      </div>
      <button className={`mapbtn${hint('C')}`} onClick={() => d({ type: 'nav', screen: 'map' })}><Icon name="map" />Карта</button>
      <TabBar />
    </>
  )
}
