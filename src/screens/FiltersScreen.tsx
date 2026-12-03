/**
 * Фильтры по прод-макету (158:17518). Концепт D: раскрывающаяся секция «Образ жизни» после типа недвижимости
 * и тема в полоске применённых («Рядом парк · 214 выше»).
 * Мягкое ранжирование: счётчик в кнопке не падает — тема поднимает подходящее, остальное остаётся.
 */
import { useState } from 'react'
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { rub } from '../components/ListingCard'
import { Glyph } from '../components/ThemeUI'
import { themeName } from '../brand/brands'

/** Группа чипсов по прод-макету фильтров (Chip 158:182): одиночный или мультивыбор, внешний вид — DS Циана */
const Chips = ({ items, on, row = false }: { items: string[]; on: string[]; row?: boolean }) => (
  <div className={`pf-chips${row ? ' row' : ''}`}>{items.map((x) => <button key={x} className="pf-chip" aria-pressed={on.includes(x)}>{x}</button>)}</div>
)

export function FiltersScreen() {
  const { s, d, isOn, hint, place, brand, look, tone } = useStore()
  const F = s.filterThemes
  const fit = F.reduce((a, t) => a + THEMES[t].total, 0)
  // D: секция свёрнута до первого касания (или раскрыта, если тема уже выбрана)
  const [open, setOpen] = useState(F.length > 0)
  const life = isOn('D') && (
    <section className={`pf-block fx-life brand-${brand.chip}${open ? ' open' : ''}${F.length ? '' : hint('D')}`}>
      <button type="button" className="fx-life-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="fx-life-t"><b>{brand.family} <span className="new">Новое</span></b>
          <small>{F.length ? F.map((t) => themeName(THEMES[t], tone)).join(', ') : 'Поднимем подходящее выше, остальное не скроем'}</small></span>
        {!open && <span className="life-dots" aria-hidden="true">{THEME_ORDER.slice(0, 4).map((t) => <i key={t} style={{ background: THEMES[t].color }} />)}</span>}
        <img className="fx-life-chev" src="./prod/chevron-down16.svg" width={16} height={16} alt="" />
      </button>
      {open && (
        // Обычные чипсы фильтров, как «Тип недвижимости»: цвет темы остаётся только в полоске применённых
        <div className="fx-chips">
          {THEME_ORDER.map((t) => <button key={t} type="button" aria-pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })}>{themeName(THEMES[t], tone)}</button>)}
        </div>
      )}
    </section>
  )
  return (
    <div className="screen full pf">
      <div className="pf-head">
        <button className="close" aria-label="Закрыть" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./prod/close24-vector.svg" width={16} height={16} alt="" /></button>
        <b>Фильтры</b>
        <button className="reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить</button>
      </div>

      {isOn('D') && (
        <div className="fx-applied">
          {['Снять', 'Квартира', 'до 75 000 ₽'].map((t) => <span key={t} className="fx-ap">{t}</span>)}
          {F.map((t) => (
            <span key={t} className={`fx-ap theme fill-${look.chipFill}`} style={{ ['--tc' as string]: THEMES[t].color }}>
              <Glyph id={t} fill={look.chipFill === 'none' ? 'none' : 'tint'} size={16} />{themeName(THEMES[t], tone)} <b>· {rub(THEMES[t].total)} выше</b>
              <button aria-label={`Снять тему ${themeName(THEMES[t], tone)}`} onClick={() => d({ type: 'toggleFilterTheme', id: t })}>×</button>
            </span>
          ))}
          <button className="fx-ap-reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить все</button>
        </div>
      )}

      <div className="pf-body">

        <Chips items={['Купить', 'Снять']} on={['Снять']} />
        <section className="pf-block"><h4>Тип недвижимости</h4>
          <Chips items={['Квартира', 'Комната', 'Дом, участок, таунхаус', 'Гараж', 'Коммерческая']} on={['Квартира']} />
        </section>
        {life}
        <div className="pf-line" />
        <section className="pf-block"><h4>Расположение</h4>
          <div className="pf-row"><span className="ico"><img src="./prod/pin16.svg" width={16} height={16} alt="" /></span><span className="tx">Москва<small>м. {place}</small></span><img src="./prod/chevron-right16.svg" width={16} height={16} alt="" /></div>
          <div className="pf-row"><span className="ico"><img src="./prod/route16.svg" width={16} height={16} alt="" /></span><span className="tx">Время в пути</span><img src="./prod/chevron-right16.svg" width={16} height={16} alt="" /></div>
        </section>
        <section className="pf-block"><h4>Цена в месяц</h4>
          <div className="pf-range"><input placeholder="от" aria-label="Цена от" /><input defaultValue="до 75 000" aria-label="Цена до" /></div>
        </section>
        <section className="pf-block"><h4>Комнат в квартире</h4>
          <Chips row items={['Студия', '1', '2', '3', '4', '5', '6+', 'Свободная планировка']} on={['Студия', '1']} />
        </section>
        <section className="pf-block"><h4>Срок аренды</h4><Chips items={['Надолго', 'Посуточно']} on={['Надолго']} /></section>
      </div>

      <div className="pf-bottom">
        {F.length > 0 && <div className="pf-fit">{rub(fit)} подходят под выбранное — покажем первыми</div>}
        <button className="pf-show" onClick={() => d({ type: 'applyFilters' })}>Показать {rub(BROAD_TOTAL)} объявлений</button>
      </div>
    </div>
  )
}

