/**
 * Фильтры по DS Циана. Концепт D: секция «Образ жизни» после цены.
 * Мягкое ранжирование: счётчик в кнопке не падает — тема поднимает подходящее, остальное остаётся.
 */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { useStore } from '../state/store'
import { rub } from '../components/ListingCard'
import { ThemeChip } from '../components/ThemeUI'

const Seg = ({ items, on }: { items: string[]; on: string[] }) => (
  <div className="fx-seg">{items.map((x) => <button key={x} aria-pressed={on.includes(x)}>{x}</button>)}</div>
)
const Chips = ({ items, on }: { items: string[]; on: string[] }) => (
  <div className="fx-chips">{items.map((x) => <button key={x} aria-pressed={on.includes(x)}>{x}</button>)}</div>
)

export function FiltersScreen() {
  const { s, d, isOn, hint, place, brand } = useStore()
  const F = s.filterThemes
  const fit = F.reduce((a, t) => a + THEMES[t].total, 0)
  return (
    <div className="screen full fx">
      <div className="fx-head">
        <button className="fx-close" aria-label="Закрыть" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./rent/chevron-left16.svg" width={20} height={20} alt="" /></button>
        <b>Фильтры</b>
        <button className="fx-reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить</button>
      </div>

      <section className="fx-sec"><Seg items={['Купить', 'Снять']} on={['Снять']} /></section>
      <section className="fx-sec"><h4>Комнатность</h4><Chips items={['Студия', '1', '2', '3', '4+']} on={['Студия', '1']} /></section>
      <section className="fx-sec"><h4>Цена в месяц</h4>
        <div className="fx-range"><label>от<input placeholder="0" /></label><label>до<input defaultValue="75 000" /></label><span>₽</span></div>
      </section>

      {isOn('D') && (
        <section className={`fx-sec fx-life brand-${brand.chip}${F.length ? '' : hint('D')}`}>
          <h4>{brand.family} <span className="new">Новое</span></h4>
          <p className="fx-cap">Поднимем подходящее выше, остальное не скроем</p>
          <div className={`tchips wrap${brand.chip === 'story' ? ' stories' : ''}`}>
            {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })} />)}
          </div>
        </section>
      )}

      <section className="fx-sec"><h4>Метро, район</h4>
        <div className="fx-row"><img src="./rent/metro-msk16.svg" width={20} height={20} alt="" /><span>м. {place}</span><button>Изменить</button></div>
      </section>
      <section className="fx-sec"><h4>Срок аренды</h4><Seg items={['Надолго', 'Посуточно']} on={['Надолго']} /></section>
      <section className="fx-sec fx-last"><h4>Ремонт</h4><Chips items={['Без ремонта', 'Косметический', 'Евроремонт', 'Дизайнерский']} on={[]} /></section>

      <div className="fx-bottom">
        {F.length > 0 && <div className="fx-fit">{rub(fit)} подходят под выбранное — покажем первыми</div>}
        <button className="fx-show" onClick={() => d({ type: 'applyFilters' })}>Показать {rub(BROAD_TOTAL)} объявлений</button>
      </div>
    </div>
  )
}
