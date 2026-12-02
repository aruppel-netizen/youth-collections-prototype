/**
 * Концепт I — вставка в выдаче по мотивам Яндекс Go («Привезти десерты?»):
 * вопрос крупным заголовком и пилюли тем в два ряда со скроллом. У пилюли — значок темы,
 * название и серая подпись-доказательство («9 мин»). Тема поднимает подходящее выше и ничего не скрывает.
 */
import { THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { LISTINGS, PLACE_GEN } from '../data/listings'
import { districtFacts, signalTheme } from '../data/signals'
import { Icon } from './Icon'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Glyph, ThemeMark } from './ThemeUI'

/** Короткая подпись пилюли: ближайшее «N мин» из доказательств темы, иначе число объявлений */
export function pillMeta(id: ThemeId): string {
  const mins = LISTINGS.map((l) => l.themes[id]?.dist?.match(/(\d+)\s*мин/)?.[1]).filter(Boolean).map(Number)
  return mins.length ? `${Math.min(...mins)} мин` : `${THEMES[id].total.toLocaleString('ru-RU')}`
}

export function ThemeInsert() {
  const { s, d, hint, tone, look, place } = useStore()
  const picked = s.themes.length > 0
  return (
    <section className={`tins${picked ? '' : hint('I')}`} aria-label="Подборки по образу жизни">
      <h3>{picked ? 'Добавить ещё образ жизни?' : `Как хочется жить у ${PLACE_GEN[place] ?? place}?`}</h3>
      <div className="tins-pills">
        {THEME_ORDER.map((t) => {
          const on = s.themes.includes(t)
          return (
            <button key={t} type="button" className={`tins-pill fill-${look.chipFill}`} aria-pressed={on}
              style={{ ['--tc' as string]: THEMES[t].color }} onClick={() => d({ type: 'toggleTheme', id: t })}>
              {look.chipFill === 'none' ? <Glyph id={t} fill="none" size={22} /> : <ThemeMark id={t} size={26} />}
              <span>{themeName(THEMES[t], tone)}</span>
              <small>{pillMeta(t)}</small>
            </button>
          )
        })}
      </div>
    </section>
  )
}

const plural = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'квартиру' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'квартиры' : 'квартир')

/** I2 — вставка по сигналу: появляется, когда 2+ сохранённых или открытых объявления разделяют тему */
export function SignalInsert() {
  const { s, d, hint, tone, look } = useStore()
  const ids = [...new Set([...s.saved, ...s.seen])]
  const t = signalTheme(LISTINGS, ids, s.dismissed)
  if (!t || s.themes.includes(t)) return null
  const n = LISTINGS.filter((l) => ids.includes(l.id) && l.themes[t]).length
  return (
    <section className={`tins tsig${hint('I2')}`} style={{ ['--tc' as string]: THEMES[t].color }} aria-label="Подсказка по образу жизни">
      <div className="tsig-head">
        {look.chipFill === 'none' ? <Glyph id={t} fill="none" size={28} /> : <ThemeMark id={t} size={36} />}
        <h3>Похоже, вам важно «{themeName(THEMES[t], tone)}»</h3>
      </div>
      <p className="tsig-sub">Вы сохранили или открыли {n} {plural(n)} с этим. Показывать такие выше? Остальное не скроем.</p>
      <div className="tsig-btns">
        <button type="button" className="ps-btn primary" onClick={() => d({ type: 'toggleTheme', id: t })}>Да, выше</button>
        <button type="button" className="ps-btn secondary" onClick={() => d({ type: 'dismiss', id: t })}>Не важно</button>
      </div>
    </section>
  )
}

/** I3 — паспорт района: «Савёловская — это про…», факты-пилюли и переход на карту со слоем */
export function DistrictInsert() {
  const { s, d, hint, look, place } = useStore()
  const facts = districtFacts(LISTINGS)
  const layers = facts.map((f) => f.theme).filter((t) => THEMES[t].layer).slice(0, 2)
  return (
    <section className={`tins tdist${s.themes.length ? '' : hint('I3')}`} aria-label="Паспорт района">
      <h3>{place} — это про…</h3>
      <div className="tins-pills">
        {facts.map((f) => (
          <button key={f.theme} type="button" className={`tins-pill fill-${look.chipFill}`} aria-pressed={s.themes.includes(f.theme)}
            style={{ ['--tc' as string]: THEMES[f.theme].color }} onClick={() => d({ type: 'toggleTheme', id: f.theme })}>
            {look.chipFill === 'none' ? <Glyph id={f.theme} fill="none" size={22} /> : <ThemeMark id={f.theme} size={26} />}
            <span>{f.text}</span>
          </button>
        ))}
      </div>
      <button type="button" className="tdist-map" onClick={() => d({ type: 'mapLayers', ids: layers })}><Icon name="map" size={16} />Показать район на карте</button>
    </section>
  )
}
