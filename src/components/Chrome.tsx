/** «Оболочка» приложения Циан: статус-бар, таб-бар, строка поиска, ряд фильтров, тост. */
import { useStore } from '../state/store'
import { Icon } from './Icon'

export function StatusBar() {
  return <div className="status"><span>9:41</span><i /></div>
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
  const { s } = useStore()
  if (!s.toast) return null
  return <div className="toast" role="status"><Icon name="bell" /><span>{s.toast}</span></div>
}
