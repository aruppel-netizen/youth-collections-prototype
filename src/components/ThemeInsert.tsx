/**
 * Концепт I — вставка в выдаче по мотивам Яндекс Go («Привезти десерты?»):
 * вопрос крупным заголовком и пилюли тем в два ряда со скроллом. У пилюли — значок темы,
 * название и серая подпись-доказательство («9 мин»). Тема поднимает подходящее выше и ничего не скрывает.
 */
import { THEMES, THEME_ORDER, type ThemeId } from '../data/themes'
import { LISTINGS, PLACE_GEN } from '../data/listings'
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
