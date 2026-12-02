/** Выдача на прод-оболочке. Концепт B: чипсы тем по сигналу, мягкое ранжирование, «Следить», пустая выдача → «Похожее по вайбу». */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { look as lookOf, quieter } from '../brand/look'
import { TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { rub } from '../components/ListingCard'
import { ProofBadge, ThemeChip, themesLabel } from '../components/ThemeUI'
import { ProdHeader } from '../prod/ProdHeader'
import { ProdSnippet } from '../prod/ProdSnippet'
import { LifeHeaderChips, ResultsSheet, SortButton } from '../components/ThemeSheets'

export function ResultsScreen() {
  const { s, d, isOn, hint, active, score, listings, brand, place, tone } = useStore()
  const empty = s.scenario === 'empty'
  const sorted = [...listings].sort((a, b) => score(b) - score(a))
  const fit = sorted.filter((l) => score(l) > 0)
  const rest = active.length ? sorted.filter((l) => !score(l)) : sorted
  const total = active.length ? active.reduce((n, t) => n + THEMES[t].total, 0) : BROAD_TOTAL
  const followed = active.length > 0 && active.every((t) => s.follow.includes(t))
  // Тему только предлагаем — на ступень тише; выбрали — в полную силу (см. ThemeChip)
  const suggested = lookOf(s.brand, quieter(s.volume))

  const onFollow = () => {
    d({ type: 'follow', ids: active })
    if (!followed) d({ type: 'toast', text: 'Пришлём новые объявления в первые часы после публикации', theme: active[0] })
  }
  const card = (l: (typeof listings)[number]) => (
    <ProdSnippet key={l.id} l={l} onOpen={() => d({ type: 'open', id: l.id })}
      onWrite={() => d({ type: 'toast', text: 'Чат в прототипе не открывается' })}
      badges={active.some((t) => l.themes[t]) ? active.map((t) => <ProofBadge key={t} id={t} proof={l.themes[t]} />) : undefined} />
  )

  return (
    <>
      <div className="screen">
        <ProdHeader title={`Снять · ${place}${empty ? ' · студия у парка до 35 тыс.' : ''}`}
          chips={[['Снять', true], ['Студия, 1-комн.', true], [empty ? 'до 35 000 ₽' : 'до 75 000 ₽', true], [`м. ${place}`, true], ['Площадь', false], ['Этаж', false], ['До метро', false]]}
          lead={isOn('R1') && !empty ? <LifeHeaderChips /> : undefined}
          onSearch={() => d({ type: 'nav', screen: 'search' })} onFilters={() => d({ type: 'nav', screen: 'filters' })} filtersHint={hint('D')} />
        <div className="pcount"><span>{empty ? '0 объявлений' : `${rub(BROAD_TOTAL)} объявлений`}</span>{isOn('R2') && !empty && <SortButton />}</div>

        {isOn('B') && !empty && (
          <div className={`themes brand-${brand.chip}${active.length ? '' : hint('B')}`}>
            <div className="lbl">{active.length ? `${brand.family}: подходящее выше, остальное ниже` : `${rub(BROAD_TOTAL)} объявлений — уточним по образу жизни?`}</div>
            <div className="tchips">
              {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={s.themes.includes(t)} count={THEMES[t].total} lookOverride={suggested} onClick={() => d({ type: 'toggleTheme', id: t })} />)}
            </div>
          </div>
        )}

        {active.length > 0 && !empty && (
          <div className="fitline">
            <span>{rub(total)} подходят — показываем первыми</span>
            <button type="button" className={`follow-link${hint('B')}`} aria-pressed={followed} onClick={onFollow}><Icon name={followed ? 'check' : 'bell'} size={14} />{followed ? 'Следите' : 'Следить'}</button>
          </div>
        )}

        {empty ? <>
          <div className="empty"><b>Ничего не нашли</b><p>Студия у парка до 35 000 ₽ у Савёловской — таких сейчас нет.</p></div>
          {isOn('B')
            ? <div className={`alt${hint('B')}`}><b>Похожее по вайбу</b><p>{themesLabel(['park'], tone)} до 50 000 ₽ — 3 варианта в 15 минутах. Ослабили только цену.</p>
                <button className="btn p wide" onClick={() => d({ type: 'relax' })}>Показать 3 варианта</button></div>
            : <div className="empty"><p>Попробуйте изменить фильтры</p></div>}
        </> : <>
          {active.length > 0 && fit.map(card)}
          {active.length > 0 && rest.length > 0 && <div className="divider">Остальные {rub(BROAD_TOTAL)} по запросу</div>}
          {rest.map(card)}
        </>}
      </div>
      <button className={`mapbtn${hint('C')}`} onClick={() => d({ type: 'nav', screen: 'map' })}><img src="./prod/map16.svg" width={16} height={16} alt="" />Карта</button>
      <TabBar />
      <ResultsSheet />
    </>
  )
}
