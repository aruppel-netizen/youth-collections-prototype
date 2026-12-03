/**
 * Подборки по образу жизни — фото-карточки (рефы «Подборки вставки» в «Штормим», 112:135145).
 * K — карусель «Подборки квартир» в ленте выдачи.
 * U — вход «Подборка по образу жизни» под фильтрами (макет 110:46272): открывает шторку выбора,
 *     а при скролле или после выбора сворачивается в чипс в ряду фильтров шапки.
 * Тема поднимает подходящее выше и ничего не скрывает.
 */
import { THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { COVER, flatsLabel } from '../data/collections'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'

/** Фото-карточка подборки: обложка, градиент цветом темы, крупное название */
export function CollectionCard({ id, pressed, onClick, size = 'm' }: { id: ThemeId; pressed: boolean; onClick: () => void; size?: 'm' | 's' }) {
  const { tone } = useStore()
  return (
    <button type="button" className={`ccard ${size}`} aria-pressed={pressed} onClick={onClick}
      style={{ ['--tc' as string]: THEMES[id].color, backgroundImage: `url(${COVER[id]})` }}>
      <span className="ccard-n">{flatsLabel(id)}</span>
      {pressed && <span className="ccard-on" aria-hidden="true">✓</span>}
      <b>{themeName(THEMES[id], tone)}</b>
    </button>
  )
}

/** K — карусель «Подборки квартир» в ленте */
export function CollectionsInsert() {
  const { s, d, hint } = useStore()
  return (
    <section className={`cins${s.themes.length ? '' : hint('K')}`} aria-label="Подборки квартир">
      <div className="cins-head">
        <h3>Подборки квартир</h3>
        <button type="button" onClick={() => d({ type: 'toast', text: 'Ссылка на подборку скопирована' })}>Поделиться</button>
      </div>
      <div className="cins-row">
        {THEME_ORDER.map((t) => <CollectionCard key={t} id={t} pressed={s.themes.includes(t)} onClick={() => d({ type: 'toggleTheme', id: t })} />)}
      </div>
    </section>
  )
}

/** Стопка фото веером */
const Stack = ({ ids, small = false }: { ids: ThemeId[]; small?: boolean }) => (
  <span className={`cstack${small ? ' s' : ''}`} aria-hidden="true">
    {ids.map((t, i) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})`, zIndex: ids.length - i }} />)}
  </span>
)

/**
 * U — вход под фильтрами (макет «Штормим»: 1, 2, «тег в фильтрах»).
 * До выбора — «По образу жизни · Выбрать ›» (макет «2»); после — «Подборка по образу жизни ›» (макет «1»), выбранное — тегом в фильтрах.
 * При скролле вход плавно сворачивается (заметка в макете: «а то будет постоянно бесить»), а в ряду фильтров появляется чипс.
 */
export function CollectionsEntry({ collapsed }: { collapsed: boolean }) {
  const { s, d, hint } = useStore()
  const picked = s.themes.length > 0
  return (
    <div className={`centry-wrap${collapsed ? ' hide' : ''}`} aria-hidden={collapsed}>
      <button type="button" tabIndex={collapsed ? -1 : 0} className={`centry${picked ? '' : ' pick'}${picked ? '' : hint('U')}`} onClick={() => d({ type: 'sheet', id: 'collections' })}>
        <Stack ids={['life', 'park', 'water']} />
        {picked
          ? <><span className="centry-tx">Подборка<br />по образу жизни</span><img src="./prod/chevron-right16.svg" width={16} height={16} alt="" /></>
          : <span className="centry-tx">По образу жизни<b>Выбрать <img src="./prod/chevron-right16.svg" width={12} height={12} alt="" /></b></span>}
      </button>
    </div>
  )
}

/** U в ряду фильтров: выбранное — тег первым («Ближе к воде ×», макет «тег в фильтрах»); пролистали без выбора — чипс «По образу жизни» */
export function CollectionsChip({ show }: { show: boolean }) {
  const { s, d, tone, look } = useStore()
  if (s.themes.length) {
    return <>{s.themes.map((t) => (
      <span key={t} className={`rent-fchip theme-fchip cchip vtag fill-${look.chipFill}`} style={{ ['--tc' as string]: THEMES[t].color }}>
        <button type="button" onClick={() => d({ type: 'sheet', id: 'collections' })}><span>{themeName(THEMES[t], tone)}</span></button>
        <button type="button" className="x" aria-label={`Снять ${themeName(THEMES[t], tone)}`} onClick={() => d({ type: 'removeTheme', id: t })}>×</button>
      </span>
    ))}</>
  }
  if (!show) return null
  return (
    <button type="button" className="rent-fchip cchip cchip-in" onClick={() => d({ type: 'sheet', id: 'collections' })}>
      <Stack ids={['life', 'park', 'water']} small /><span>По образу жизни</span>
      <img src="./rent/chevron-down16.svg" width={16} height={16} alt="" />
    </button>
  )
}

/** Шторка U «Вайб района» (макет «выбрал»): текстовые чипсы со счётчиками, можно несколько */
export function CollectionsPicker() {
  const { s, d, tone } = useStore()
  return (
    <div className="vpick">
      {THEME_ORDER.map((t) => (
        <button key={t} type="button" aria-pressed={s.themes.includes(t)} onClick={() => d({ type: 'toggleTheme', id: t })}>
          {themeName(THEMES[t], tone)}<span>{THEMES[t].total}</span>
        </button>
      ))}
    </div>
  )
}

/** C: переход с карты в подборку — по включённым слоям */
export function MapCollectionLink() {
  const { s, d, tone } = useStore()
  const ids = s.layers
  if (!ids.length) return null
  const name = ids.length === 1 ? `«${themeName(THEMES[ids[0]], tone)}»` : `«${themeName(THEMES[ids[0]], tone)}» +${ids.length - 1}`
  return (
    <button type="button" className="cmaplink" onClick={() => d({ type: 'openCollection', ids })}>
      <Stack ids={ids.slice(0, 3)} small />
      <span className="tx">Подборка {name}<small>{ids.reduce((n, t) => n + THEMES[t].total, 0).toLocaleString('ru-RU')} квартир — списком, подходящие первыми</small></span>
      <img src="./prod/chevron-right16.svg" width={16} height={16} alt="" />
    </button>
  )
}
