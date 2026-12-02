/**
 * Фильтры по прод-макету (158:17518). Концепт D: секция «Образ жизни» после типа недвижимости.
 * Мягкое ранжирование: счётчик в кнопке не падает — тема поднимает подходящее, остальное остаётся.
 */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { rub } from '../components/ListingCard'
import { Glyph, ThemeChip, ThemeMark } from '../components/ThemeUI'
import { ThemeCover } from '../components/Art'
import { themeName } from '../brand/brands'
import type { ThemeId } from '../data/themes'

/** Группа чипсов по прод-макету фильтров (Chip 158:182): одиночный или мультивыбор, внешний вид — DS Циана */
const Chips = ({ items, on, row = false }: { items: string[]; on: string[]; row?: boolean }) => (
  <div className={`pf-chips${row ? ' row' : ''}`}>{items.map((x) => <button key={x} className="pf-chip" aria-pressed={on.includes(x)}>{x}</button>)}</div>
)

export function FiltersScreen() {
  const { s, d, isOn, hint, place, brand, look, tone } = useStore()
  const F = s.filterThemes
  const fit = F.reduce((a, t) => a + THEMES[t].total, 0)
  const life = (isOn('D') || isOn('F2')) && (
    <section className={`pf-block fx-life brand-${brand.chip}${F.length ? '' : hint(isOn('F2') ? 'F2' : 'D')}`}>
      <h4>{brand.family} <span className="new">Новое</span></h4>
      <p className="fx-cap">Поднимем подходящее выше, остальное не скроем</p>
      <div className={`tchips wrap${brand.chip === 'story' ? ' stories' : ''}`}>
        {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })} />)}
      </div>
    </section>
  )
  return (
    <div className="screen full pf">
      <div className="pf-head">
        <button className="close" aria-label="Закрыть" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./prod/close24-vector.svg" width={16} height={16} alt="" /></button>
        <b>Фильтры</b>
        <button className="reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить</button>
      </div>

      {isOn('F2') && (
        <div className={`fx-applied${hint('F2')}`}>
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
        {isOn('F1') && (
          <section className={`pf-block fx-tiles-sec${F.length ? '' : hint('F1')}`}>
            <h4>{brand.family} <span className="new">Новое</span></h4>
            <p className="fx-cap">Поднимем подходящее выше, остальное не скроем</p>
            <div className="fx-tiles">{THEME_ORDER.map((t) => <ThemeTile key={t} id={t} pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })} />)}</div>
          </section>
        )}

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

/** F1: тема карточкой. Тихо — иконка и название; средне — тинт и пиктограмма в кружке; громко — обложка темы */
function ThemeTile({ id, pressed, onClick }: { id: ThemeId; pressed: boolean; onClick: () => void }) {
  const { look, tone } = useStore()
  const t = THEMES[id]
  return (
    <button className={`fx-tile fill-${look.chipFill} cover-${look.cover}`} aria-pressed={pressed} onClick={onClick} style={{ ['--tc' as string]: t.color }}>
      {look.cover === 'full' ? <span className="fx-tile-cover"><ThemeCover id={id} /></span>
        : look.chipFill === 'none' ? <Glyph id={id} fill="none" size={26} /> : <ThemeMark id={id} size={30} />}
      <span className="fx-tile-name">{themeName(t, tone)}</span>
      <small>{rub(t.total)}</small>
      {pressed && <span className="fx-tile-check">✓</span>}
    </button>
  )
}
