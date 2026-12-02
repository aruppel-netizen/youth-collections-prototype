/** Шапка выдачи по прод-макету (158:17196): поле поиска, «Сохранить», кнопка фильтров с точкой, быстрые фильтры. */
import type { ReactNode } from 'react'

const ic = (n: string) => `./prod/${n}`

export function ProdHeader({ title, chips, lead, onSearch, onFilters, filtersHint = '' }: {
  title: string
  /** Быстрые фильтры: [текст, выбран] */
  chips: [string, boolean][]
  /** Первым в ряду быстрых фильтров (R1: «Образ жизни» или выбранные темы) */
  lead?: ReactNode
  onSearch: () => void
  onFilters: () => void
  filtersHint?: string
}) {
  return (
    <div className="ph">
      <div className="ph-search">
        <button type="button" className="ph-q" onClick={onSearch}>
          <img src={ic('search16.svg')} width={16} height={16} alt="" />
          <span>{title}</span>
        </button>
        <button type="button" className="ph-save">Сохранить</button>
        <button type="button" className={`ph-filters${filtersHint}`} aria-label="Фильтры" onClick={onFilters}>
          <img src={ic('filters24.svg')} width={30} height={28} alt="" />
        </button>
      </div>
      <div className="ph-chips">
        {lead}
        {chips.map(([t, on]) => (
          <span key={t} className={`ph-chip${on ? ' on' : ''}`}>
            <span>{t}</span>
            <img src={ic('chevron-down16.svg')} width={16} height={16} alt="" />
          </span>
        ))}
      </div>
    </div>
  )
}
