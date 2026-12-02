/** Карточка объявления: блок «Почему в теме» — доказательство с расстояниями и мини-картой. */
import { THEMES, type ThemeId } from '../data/themes'
import { useStore } from '../state/store'
import { Icon } from '../components/Icon'
import { Room } from '../components/Art'
import { MapView } from '../components/MapView'
import { rub } from '../components/ListingCard'
import { ThemeChip, ThemeMark, themesLabel } from '../components/ThemeUI'

export function CardScreen() {
  const { s, d, active, listings, brand, tone } = useStore()
  const l = listings.find((x) => x.id === s.open)
  if (!l) return null
  const mine = active.filter((t) => l.themes[t])
  const others = (Object.keys(l.themes) as ThemeId[]).filter((t) => !active.includes(t))
  const accent = mine.length ? THEMES[mine[0]].color : '#0468FF'

  return (
    <>
      <div className="screen full">
        <div className="dtop"><Room pal={l.pal} /><button className="dback" aria-label="Назад" onClick={() => d({ type: 'nav', screen: s.back })}><Icon name="back" /></button></div>
        <div className="dbody">
          <div className="price lg">{rub(l.price)} ₽/мес.</div>
          <div className="muted sm">Залог {rub(l.price)} ₽ · {l.owner ? 'без комиссии, собственник' : 'комиссия 50%'}</div>
          <div className="params mt8">{l.rooms} · {l.area} м² · {l.floor} этаж</div>
          <div className="addr">{l.addr}</div>
          <div className="metro"><span className="m">М</span>{l.metro} · {l.min} мин. пешком</div>

          {mine.length > 0 ? (
            <section className={`why brand-${brand.badge}`} style={{ ['--tc' as string]: accent }}>
              <h3>Почему в теме {themesLabel(mine, tone)}</h3>
              <p className="sm">Посчитали по карте и описанию. Расстояния — пешком от подъезда.</p>
              {mine.map((t) => (
                <div key={t} className="wrow"><ThemeMark id={t} size={28} /><span>{l.themes[t]!.what}</span><b>{l.themes[t]!.dist ?? '✓'}</b></div>
              ))}
              <div className="strip"><MapView viewBox={`${l.x - 120} ${l.y - 60} 240 110`} interactive={false} /></div>
            </section>
          ) : (
            <section className="why neutral"><h3>{brand.family}</h3><p className="sm">Эта квартира есть в темах ниже — можно найти похожие</p></section>
          )}

          {others.length > 0 && (
            <div className="also">Ещё в темах
              <div className="tchips wrap">{others.map((t) => <ThemeChip key={t} id={t} pressed={false} onClick={() => d({ type: 'pickTheme', id: t })} />)}</div>
            </div>
          )}
        </div>
      </div>
      <div className="dacts"><button className="btn p"><Icon name="chat" />Написать</button><button className="btn s"><Icon name="phone" />Позвонить</button></div>
    </>
  )
}
