/**
 * Выдача на прод-оболочке. U — вход в подборки под фильтрами (сворачивается в чипс), K — карусель подборок после 4-го объявления,
 * I/I2/I3 — другие вставки; мягкое ранжирование, «Следить», пустая выдача → «Похожее по вайбу».
 */
import { useState } from 'react'
import { THEMES } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { rub } from '../components/ListingCard'
import { themesLabel } from '../components/ThemeUI'
import { DistrictInsert, SignalInsert, ThemeInsert } from '../components/ThemeInsert'
import { ShareCollectionSheet } from '../components/ShareCollection'
import { CollectionsChip, CollectionsEntry, CollectionsInsert } from '../components/Collections'
import { ProdHeader } from '../prod/ProdHeader'
import { ProdSnippet } from '../prod/ProdSnippet'
import { LifeHeaderChips, ResultsSheet, SortButton } from '../components/ThemeSheets'

export function ResultsScreen() {
  const { s, d, isOn, hint, active, score, listings, place, tone } = useStore()
  const empty = s.scenario === 'empty'
  const sorted = [...listings].sort((a, b) => score(b) - score(a))
  const fit = sorted.filter((l) => score(l) > 0)
  const rest = active.length ? sorted.filter((l) => !score(l)) : sorted
  const total = active.length ? active.reduce((n, t) => n + THEMES[t].total, 0) : BROAD_TOTAL
  const followed = active.length > 0 && active.every((t) => s.follow.includes(t))
  // U: пролистали вход — он сворачивается в чипс в ряду фильтров шапки
  const [scrolled, setScrolled] = useState(false)

  const onFollow = () => {
    d({ type: 'follow', ids: active })
    if (!followed) d({ type: 'toast', text: 'Пришлём новые объявления в первые часы после публикации', theme: active[0] })
  }
  const card = (l: (typeof listings)[number]) => (
    <ProdSnippet key={l.id} l={l} saved={s.saved.includes(l.id)} onSave={() => d({ type: 'save', id: l.id })} onOpen={() => d({ type: 'open', id: l.id })}
      onWrite={() => d({ type: 'toast', text: 'Чат в прототипе не открывается' })} />
  )

  return (
    <>
      <div className="screen" onScroll={isOn('U') ? (e) => setScrolled(e.currentTarget.scrollTop > 120) : undefined}>
        <ProdHeader title={`Снять · ${place}${empty ? ' · студия у парка до 35 тыс.' : ''}`}
          chips={[['Снять', true], ['Студия, 1-комн.', true], [empty ? 'до 35 000 ₽' : 'до 75 000 ₽', true], [`м. ${place}`, true], ['Площадь', false], ['Этаж', false], ['До метро', false]]}
          lead={isOn('R1') && !empty ? <LifeHeaderChips /> : isOn('U') && !empty ? <CollectionsChip show={scrolled} /> : undefined}
          onSearch={() => d({ type: 'nav', screen: 'search' })} onFilters={() => d({ type: 'nav', screen: 'filters' })} filtersHint={hint('D')} />
        <div className="pcount"><span>{empty ? '0 объявлений' : `${rub(BROAD_TOTAL)} объявлений`}</span>{isOn('R2') && !empty && <SortButton />}</div>
        {isOn('U') && !empty && <CollectionsEntry />}

        {active.length > 0 && !empty && (
          <div className="fitline">
            <span>{rub(total)} подходят — первыми</span>
            <button type="button" className="follow-link" onClick={() => d({ type: 'sheet', id: 'shareCol' })}><Icon name="link" size={14} />Поделиться</button>
            <button type="button" className="follow-link" aria-pressed={followed} onClick={onFollow}><Icon name={followed ? 'check' : 'bell'} size={14} />{followed ? 'Следите' : 'Следить'}</button>
          </div>
        )}

        {empty ? <>
          <div className="empty"><b>Ничего не нашли</b><p>Студия у парка до 35 000 ₽ у Савёловской — таких сейчас нет.</p></div>
          {isOn('I')
            ? <div className={`alt${hint('I')}`}><b>Похожее по вайбу</b><p>{themesLabel(['park'], tone)} до 50 000 ₽ — 3 варианта в 15 минутах. Ослабили только цену.</p>
                <button className="btn p wide" onClick={() => d({ type: 'relax' })}>Показать 3 варианта</button></div>
            : <div className="empty"><p>Попробуйте изменить фильтры</p></div>}
        </> : <>
          {(() => {
            // Лента: сначала подходящие, разделитель, остальные; вставка I — после 4-го объявления
            const rows = [
              ...(active.length ? fit.map(card) : []),
              ...(active.length && rest.length ? [<div key="div" className="divider">Остальные {rub(BROAD_TOTAL)} по запросу</div>] : []),
              ...rest.map(card),
            ]
            const insert = isOn('K') ? <CollectionsInsert key="insert" /> : isOn('I') ? <ThemeInsert key="insert" /> : isOn('I2') ? <SignalInsert key="insert" /> : isOn('I3') ? <DistrictInsert key="insert" /> : null
            if (!insert) return rows
            let n = 0
            const at = rows.findIndex((r) => r.type === ProdSnippet && ++n === 4)
            rows.splice(at < 0 ? rows.length : at + 1, 0, insert)
            return rows
          })()}
        </>}
      </div>
      <button className={`mapbtn${hint('C')}`} onClick={() => d({ type: 'nav', screen: 'map' })}><img src="./prod/map16.svg" width={16} height={16} alt="" />Карта</button>
      <TabBar />
      <ResultsSheet />
      <ShareCollectionSheet ids={active} place={place} />
    </>
  )
}
