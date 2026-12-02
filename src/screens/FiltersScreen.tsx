/** Фильтры. Концепт D: секция «Образ жизни» рядом с параметрами, счётчик в кнопке. */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Icon } from '../components/Icon'
import { rub } from '../components/ListingCard'
import { ThemeChip } from '../components/ThemeUI'

const Seg = ({ items, on }: { items: string[]; on: string[] }) => (
  <div className="seg">{items.map((x) => <button key={x} aria-pressed={on.includes(x)}>{x}</button>)}</div>
)

export function FiltersScreen() {
  const { s, d, isOn, hint, place, brand, tone } = useStore()
  const F = s.filterThemes
  const n = F.length ? F.reduce((a, t) => a + THEMES[t].total, 0) : BROAD_TOTAL
  return (
    <div className="screen full">
      <div className="fhead">
        <button aria-label="Закрыть" onClick={() => d({ type: 'nav', screen: 'results' })}><Icon name="close" /></button>
        <span className="grow">Фильтры</span>
        <button onClick={() => d({ type: 'resetFilters' })}>Сбросить</button>
      </div>
      {F.length > 0 && <div className="frow wrap">{F.map((t) => <span key={t} className="fchip soft">{themeName(THEMES[t], tone)} <small>+{THEMES[t].total}</small></span>)}</div>}
      <div className="fsec"><Seg items={['Купить', 'Снять']} on={['Снять']} /></div>
      <div className="fsec"><h4>Тип недвижимости</h4><Seg items={['Квартира', 'Комната', 'Дом, участок']} on={['Квартира']} /></div>

      {isOn('D') && (
        <div className={`fsec life brand-${brand.chip}${F.length ? '' : hint('D')}`}>
          <h4>{brand.family} <span className="new">Новое</span></h4>
          <div className="tchips wrap">
            {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })} />)}
          </div>
          <div className="cap">Подбираем по карте и данным объявления. Остальные варианты не скрываем — подходящие поднимаем выше.</div>
        </div>
      )}

      <div className="fsec"><h4>Расположение</h4>
        <div className="lrow"><span className="pin"><Icon name="pin" size={16} /></span><span className="grow">Москва<small>м. {place}</small></span><Icon name="chev" /></div>
        <div className="lrow"><span className="pin"><Icon name="clock" size={16} /></span><span className="grow">Время в пути</span><Icon name="chev" /></div>
      </div>
      <div className="fsec"><h4>Цена в месяц</h4><div className="range"><div>от</div><div>до 75 000</div></div></div>
      <div className="fsec pad-bottom"><h4>Комнат</h4><Seg items={['Студия', '1', '2', '3+']} on={['Студия', '1']} /></div>
      <div className="fbottom"><button className="btn p wide tall" onClick={() => d({ type: 'applyFilters' })}>Показать {rub(n)} объявлений</button></div>
    </div>
  )
}
