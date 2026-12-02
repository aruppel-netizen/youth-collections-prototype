/**
 * Фильтры по DS Циана. Концепт D: секция «Образ жизни» после цены.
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

const Seg = ({ items, on }: { items: string[]; on: string[] }) => (
  <div className="fx-seg">{items.map((x) => <button key={x} aria-pressed={on.includes(x)}>{x}</button>)}</div>
)
const Chips = ({ items, on }: { items: string[]; on: string[] }) => (
  <div className="fx-chips">{items.map((x) => <button key={x} aria-pressed={on.includes(x)}>{x}</button>)}</div>
)

export function FiltersScreen() {
  const { s, d, isOn, hint, place, brand, look, tone } = useStore()
  const F = s.filterThemes
  const fit = F.reduce((a, t) => a + THEMES[t].total, 0)
  return (
    <div className="screen full fx">
      <div className="fx-head">
        <button className="fx-close" aria-label="Закрыть" onClick={() => d({ type: 'nav', screen: 'results' })}><img src="./rent/chevron-left16.svg" width={20} height={20} alt="" /></button>
        <b>Фильтры</b>
        <button className="fx-reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить</button>
      </div>

      {isOn('F2') && (
        <div className={`fx-applied${hint('F2')}`}>
          {['Снять надолго', 'Студия, 1', 'до 75 000 ₽'].map((t) => <span key={t} className="fx-ap">{t}</span>)}
          {F.map((t) => (
            <span key={t} className={`fx-ap theme fill-${look.chipFill}`} style={{ ['--tc' as string]: THEMES[t].color }}>
              <Glyph id={t} fill={look.chipFill === 'none' ? 'none' : 'tint'} size={16} />{themeName(THEMES[t], tone)} <b>· {rub(THEMES[t].total)} выше</b>
              <button aria-label={`Снять тему ${themeName(THEMES[t], tone)}`} onClick={() => d({ type: 'toggleFilterTheme', id: t })}>×</button>
            </span>
          ))}
          <button className="fx-ap-reset" onClick={() => d({ type: 'resetFilters' })}>Сбросить все</button>
        </div>
      )}

      {isOn('F1') && (
        <section className={`fx-sec fx-tiles-sec${F.length ? '' : hint('F1')}`}>
          <h4>{brand.family} <span className="new">Новое</span></h4>
          <p className="fx-cap">Поднимем подходящее выше, остальное не скроем</p>
          <div className="fx-tiles">{THEME_ORDER.map((t) => <ThemeTile key={t} id={t} pressed={F.includes(t)} onClick={() => d({ type: 'toggleFilterTheme', id: t })} />)}</div>
        </section>
      )}

      <section className="fx-sec"><Seg items={['Купить', 'Снять']} on={['Снять']} /></section>
      <section className="fx-sec"><h4>Комнатность</h4><Chips items={['Студия', '1', '2', '3', '4+']} on={['Студия', '1']} /></section>
      <section className="fx-sec"><h4>Цена в месяц</h4>
        <div className="fx-range"><label>от<input placeholder="0" /></label><label>до<input defaultValue="75 000" /></label><span>₽</span></div>
      </section>

      {(isOn('D') || isOn('F2')) && (
        <section className={`fx-sec fx-life brand-${brand.chip}${F.length ? '' : hint(isOn('F2') ? 'F2' : 'D')}`}>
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
