/**
 * Варианты подборок в выдаче:
 * R1 — чипс «Образ жизни» в ряду фильтров шапки + шторка тем; выбранная тема — снимаемый чипс.
 * R2 — сортировка «По образу жизни» с объяснением «как сортируем».
 */
import { THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { BROAD_TOTAL } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Icon } from './Icon'
import { Glyph, ThemeChip } from './ThemeUI'
import { CollectionsPicker } from './Collections'

const rub = (n: number) => n.toLocaleString('ru-RU')
const fitOf = (ids: ThemeId[]) => ids.reduce((a, t) => a + THEMES[t].total, 0)

/**
 * R2: «По образу жизни» — первым пунктом и блоком: радио + теги тем со счётчиками всегда на виду,
 * чтобы было понятно, что значит сортировка. Тап по тегу сам включает сортировку; выбранный тег — цветом темы с ✓.
 */
function SortLife() {
  const { s, d, tone } = useStore()
  const on = s.sort === 'life'
  const pick = (t: ThemeId) => { if (!on) d({ type: 'sort', id: 'life' }); d({ type: 'toggleTheme', id: t }) }
  return (
    <div className={`slife${on ? ' on' : ''}`}>
      <button type="button" className="radio" aria-pressed={on} onClick={() => d({ type: 'sort', id: 'life' })}>
        <span className="dot" /><span className="slife-t">По образу жизни<small>Подходящее первым, остальное ниже</small></span><span className="new">Новое</span>
      </button>
      <div className="stags" role="group" aria-label="Что важно рядом">
        {THEME_ORDER.map((t) => (
          <button key={t} type="button" className="stag" aria-pressed={on && s.themes.includes(t)} style={{ ['--tc' as string]: THEMES[t].color }} onClick={() => pick(t)}>
            <i aria-hidden="true" />{themeName(THEMES[t], tone)}<small>{THEMES[t].total}</small>
          </button>
        ))}
      </div>
      {on && <details className="howsort">
        <summary>Как сортируем</summary>
        <p>Сначала объявления, рядом с которыми есть то, что вы выбрали: считаем по карте и описанию, расстояние — пешком. Остальные объявления по запросу идут ниже, ничего не скрываем.</p>
      </details>}
    </div>
  )
}

/** R1: чипс в ряду фильтров шапки. Нет темы — «Образ жизни», есть — цветные чипсы тем с крестиком */
export function LifeHeaderChips() {
  const { s, d, look, tone, hint } = useStore()
  if (!s.themes.length) {
    return (
      <button type="button" className={`rent-fchip life-fchip${hint('R1')}`} onClick={() => d({ type: 'sheet', id: 'themes' })}>
        <span className="life-dots" aria-hidden="true">{THEME_ORDER.slice(0, 3).map((t) => <i key={t} style={{ background: THEMES[t].color }} />)}</span>
        <span>Образ жизни</span>
        <img src="./rent/chevron-down16.svg" width={16} height={16} alt="" />
      </button>
    )
  }
  return <>{s.themes.map((t) => (
    <span key={t} className={`rent-fchip theme-fchip fill-${look.chipFill}`} style={{ ['--tc' as string]: THEMES[t].color }}>
      <button type="button" onClick={() => d({ type: 'sheet', id: 'themes' })}><Glyph id={t} fill={look.chipFill === 'none' ? 'none' : 'tint'} size={18} /><span>{themeName(THEMES[t], tone)}</span></button>
      <button type="button" className="x" aria-label={`Снять тему ${themeName(THEMES[t], tone)}`} onClick={() => d({ type: 'removeTheme', id: t })}>×</button>
    </span>
  ))}</>
}

/** R2: кнопка сортировки справа от счётчика */
export function SortButton() {
  const { s, d, tone, hint } = useStore()
  const label = s.sort === 'life' ? (s.themes.length ? `По образу жизни · ${themeName(THEMES[s.themes[0]], tone)}${s.themes.length > 1 ? ` +${s.themes.length - 1}` : ''}` : 'По образу жизни') : 'По умолчанию'
  return (
    <button type="button" className={`sortbtn${hint('R2')}`} onClick={() => d({ type: 'sheet', id: 'sort' })}>
      <Icon name="list" size={16} /><span>{label}</span>
    </button>
  )
}

function ThemePicker() {
  const { s, d } = useStore()
  return (
    <div className="tchips wrap sheet-themes">
      {THEME_ORDER.map((t) => <ThemeChip key={t} id={t} pressed={s.themes.includes(t)} count={THEMES[t].total} onClick={() => d({ type: 'toggleTheme', id: t })} />)}
    </div>
  )
}

export function ResultsSheet() {
  const { s, d, brand } = useStore()
  if (!s.sheet || s.sheet === 'shareCol') return null
  const close = () => d({ type: 'sheet', id: null })
  const fit = fitOf(s.themes)
  const cta = `Показать ${rub(BROAD_TOTAL)}${s.themes.length ? ` · ${rub(fit)} выше` : ''}`
  return (
    <>
      <div className="backdrop" onClick={close} />
      <div className="sheet rsheet" role="dialog" aria-label={s.sheet === 'sort' ? 'Сортировка' : s.sheet === 'collections' ? 'Подборки' : brand.family}>
        <div className="grab" />
        {s.sheet === 'collections' ? <>
          <b className="sheet-title center">Вайб района</b>
          <p className="sheet-sub center">Найдём подходящее для вас — поднимем выше, остальное не скроем</p>
          <CollectionsPicker />
        </> : s.sheet === 'themes' ? <>
          <b className="sheet-title">{brand.family}</b>
          <p className="sheet-sub">Поднимем подходящее выше, остальное не скроем</p>
          <ThemePicker />
        </> : <>
          <b className="sheet-title">Сортировка</b>
          <SortLife />
          {([['default', 'По умолчанию'], ['cheap', 'Сначала дешевле'], ['new', 'Сначала новые']] as const).map(([id, t]) => (
            <button key={id} type="button" className="radio" aria-pressed={id === 'default' && s.sort === 'default'}
              onClick={() => id === 'default' && d({ type: 'sort', id })}>
              <span className="dot" />{t}
            </button>
          ))}
        </>}
        <button type="button" className="fx-show" onClick={close}>{s.sheet === 'collections' ? `Показать ${rub(BROAD_TOTAL)} объявлений` : cta}</button>
      </div>
    </>
  )
}
