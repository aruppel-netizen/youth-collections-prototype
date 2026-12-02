/** Шапка поиска как в проде (RentSearchHeader из «Совместных поисков»): поле, кнопка фильтров, чипсы параметров. */
import type { ReactNode } from 'react'
const ic = (n: string) => `./rent/${n}.svg`

export function ProdHeader({ title, chips, lead, onSearch, onFilters, filtersHint = '' }: {
  title: string
  chips: [string, boolean][]
  /** Первым в ряду чипсов (R1: «Образ жизни» или выбранные темы) */
  lead?: ReactNode
  onSearch: () => void
  onFilters: () => void
  filtersHint?: string
}) {
  return (
    <div className="rent-head">
      <div className="rent-head__search">
        <button type="button" className="rent-head__q" onClick={onSearch}>
          <img src={ic('search16')} width={16} height={16} alt="" />
          <span>{title}</span>
        </button>
        <button type="button" className={`rent-head__filters${filtersHint}`} aria-label="Фильтры" onClick={onFilters}>
          <img src={ic('filters')} width={30} height={28} alt="" />
        </button>
      </div>
      <div className="rent-head__chips">
        {lead}
        {chips.map(([t, on]) => (
          <span key={t} className={`rent-fchip${on ? ' is-on' : ''}`}>
            <span>{t}</span>
            <img src={ic('chevron-down16')} width={16} height={16} alt="" />
          </span>
        ))}
      </div>
    </div>
  )
}
