/** Карточка объявления в прод-виде. Блок «Почему в теме» — доказательство; оформление по громкости бренда. */
import { useState } from 'react'
import { THEMES, type ThemeId } from '../data/themes'
import { useStore } from '../state/store'
import { look as lookOf, quieter } from '../brand/look'
import { ThemeCover } from '../components/Art'
import { rub } from '../components/ListingCard'
import { Glyph, ThemeChip, ThemeMark, themesLabel } from '../components/ThemeUI'

export function CardScreen() {
  const { s, d, active, listings, tone, look } = useStore()
  const [shot, setShot] = useState(0)
  const l = listings.find((x) => x.id === s.open)
  if (!l) return null
  const i = listings.indexOf(l)
  const photos = [0, 1, 2, 3].map((k) => listings[(i + k) % listings.length].photo)
  const mine = active.filter((t) => l.themes[t])
  const others = (Object.keys(l.themes) as ThemeId[]).filter((t) => !active.includes(t))
  const main = mine[0]

  return (
    <>
      <div className="screen full pc">
        <div className="pc-gal" style={{ backgroundImage: `url(${photos[shot]})` }} onClick={() => setShot((shot + 1) % photos.length)}>
          <button className="pc-ico pc-back" aria-label="Назад" onClick={(e) => { e.stopPropagation(); d({ type: 'nav', screen: s.back }) }}><img src="./rent/chevron-left16.svg" width={20} height={20} alt="" /></button>
          <span className="pc-right">
            <button className="pc-ico" aria-label="Поделиться" onClick={(e) => e.stopPropagation()}><img src="./rent/share-ios.svg" width={20} height={20} alt="" /></button>
            <button className="pc-ico" aria-label="В избранное" onClick={(e) => e.stopPropagation()}><img src="./rent/fav-off.svg" width={20} height={20} alt="" /></button>
          </span>
          <span className="pc-count">{shot + 1} / {photos.length}</span>
        </div>

        <div className="pc-body">
          <div className="pc-price">{rub(l.price)} ₽/мес.</div>
          <div className="pc-sub">Залог {rub(l.price)} ₽ · {l.owner ? 'без комиссии, собственник' : 'комиссия 50%'}</div>
          <div className="pc-params">{l.rooms} · {l.area} м² · {l.floor.replace('/', ' из ')} этаж</div>
          <div className="pc-addr">{l.addr}, Москва</div>
          <div className="pc-metro"><img src="./rent/card-metro-moscow.svg" width={16} height={16} alt="" />{l.metro}<img src="./rent/card-walk.svg" width={16} height={16} alt="" />{l.min} мин.</div>

          {main && (
            <section className={`why why-${look.headerBg}`} style={{ ['--tc' as string]: THEMES[main].color }}>
              {look.cover === 'full' && <span className="why-cover"><ThemeCover id={main} /></span>}
              <h3>Почему в теме {themesLabel(mine, tone)}</h3>
              <p className="why-sub">Посчитали по карте и описанию. Расстояния — пешком от подъезда.</p>
              {mine.map((t) => (
                <div key={t} className="wrow">
                  {look.chipFill === 'none' ? <Glyph id={t} fill="none" size={24} /> : <ThemeMark id={t} size={28} />}
                  <span>{l.themes[t]!.what}</span><b>{l.themes[t]!.dist ?? '✓'}</b>
                </div>
              ))}
            </section>
          )}

          <section className="pc-sec"><h3>Описание</h3>
            <p>Светлая квартира в {l.min} минутах от метро. {l.owner ? 'Сдаёт собственник.' : 'Показ в удобное время.'} Можно с животными по договорённости.</p>
          </section>

          {others.length > 0 && (
            <section className="pc-sec"><h3>Ещё в темах</h3>
              <div className="tchips wrap">{others.map((t) => <ThemeChip key={t} id={t} pressed={false} lookOverride={lookOf(s.brand, quieter(s.volume))} onClick={() => d({ type: 'pickTheme', id: t })} />)}</div>
            </section>
          )}
        </div>
      </div>
      <div className="pc-acts">
        <button className="rc__btn rc__btn--secondary"><img src="./rent/card-phone.svg" width={16} height={16} alt="" />Позвонить</button>
        <button className="rc__btn rc__btn--primary" onClick={() => d({ type: 'toast', text: 'Чат в прототипе не открывается' })}><img src="./rent/card-message.svg" width={16} height={16} alt="" />Написать</button>
      </div>
    </>
  )
}
