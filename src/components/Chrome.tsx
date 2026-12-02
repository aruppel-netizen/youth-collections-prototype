/** «Оболочка» приложения Циан: статус-бар, таб-бар, строка поиска, ряд фильтров, тост. */
import { useStore } from '../state/store'
import { Icon } from './Icon'
import { THEMES } from '../data/themes'
import { themeName } from '../brand/brands'
import { ThemeMark } from './ThemeUI'
import { ThemeCover } from './Art'

export function StatusBar() {
  return (
    <div className="status">
      <span>9:41</span>
      <span className="sb-icons">
        <img src="./prod/sb-cellular.svg" width={17} height={11} alt="" />
        <img src="./prod/sb-wifi.svg" width={15} height={11} alt="" />
        <img src="./prod/sb-battery.svg" width={24} height={11} alt="" />
      </span>
    </div>
  )
}

export { ProdTabBar as TabBar } from '../prod/ProdTabBar'

export function SearchBar({ suffix = '', save = true }: { suffix?: string; save?: boolean }) {
  const { d, place, hint } = useStore()
  return (
    <div className="sbar">
      <button className="q" onClick={() => d({ type: 'nav', screen: 'search' })}><Icon name="search" /> Снять · {place}{suffix}</button>
      {save && <button className="save">Сохранить</button>}
      <button className={`flt${hint('D')}`} aria-label="Фильтры" onClick={() => d({ type: 'nav', screen: 'filters' })}><Icon name="filter" /></button>
    </div>
  )
}

export function FilterRow() {
  const { place } = useStore()
  return (
    <div className="frow">
      {['Снять надолго', 'Квартира, студия', 'до 75 000 ₽', `м. ${place}`].map((f) => <span key={f} className="fchip">{f} ⌄</span>)}
    </div>
  )
}

export function Toast() {
  const { s, look, tone } = useStore()
  if (!s.toast) return null
  if (s.push) {
    const t = THEMES[s.push]
    return (
      <div className="push" role="status">
        <span className="papp">Ц</span>
        <span className="ptx"><b>Новое в «{themeName(t, tone)}»</b>{s.toast}</span>
        {look.cover === 'full' ? <span className="pcover"><ThemeCover id={s.push} /></span> : <ThemeMark id={s.push} size={28} />}
      </div>
    )
  }
  return <div className="toast" role="status"><Icon name="bell" /><span>{s.toast}</span></div>
}
