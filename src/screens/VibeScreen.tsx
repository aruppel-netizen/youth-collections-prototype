/**
 * A · подборка по вайбу — отдельная выдача из типса в поиске.
 * Своя тема и своя ссылка: обычная выдача и её фильтры не меняются, поэтому другие сегменты не путаются.
 * Внизу — «Все N по запросу»: из подборки всегда можно вернуться в обычную выдачу, ничего не спрятано.
 */
import { THEMES, THEME_ORDER } from '../data/themes'
import { BROAD_TOTAL, LISTINGS, PLACE_GEN } from '../data/listings'
import { COVER, flatsLabel } from '../data/collections'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { TabBar } from '../components/Chrome'
import { Icon } from '../components/Icon'
import { rub } from '../components/ListingCard'
import { ThemeMark } from '../components/ThemeUI'
import { ProdSnippet } from '../prod/ProdSnippet'
import { ShareCollectionSheet } from '../components/ShareCollection'
import { useState } from 'react'

const APPS = [['Telegram', 'T', '#2aa3e0'], ['WhatsApp', 'W', '#25c066'], ['ВКонтакте', 'B', '#2b72e6']] as const

export function VibeScreen() {
  const { s, d, tone } = useStore()
  const t = s.vibe
  const place = s.vibePlace
  const at = PLACE_GEN[place] ?? place
  const fit = LISTINGS.filter((l) => l.themes[t])
  const name = themeName(THEMES[t], tone)
  const share = () => d({ type: 'sheet', id: 'shareCol' })
  const send = (where: string) => d({ type: 'toast', text: `Отправили подборку «${name}» в ${where}`, theme: t })
  // Одна цифра на всю шапку: сколько квартир в подборке у места. Фото — из подходящих объявлений
  const count = flatsLabel(t)
  const photos = [...fit.map((l) => l.photo), COVER[t]].slice(0, 3)
  const proofs = [...new Set(fit.map((l) => l.themes[t]).filter(Boolean).map((x) => `${x!.what}${x!.dist ? ` — ${x!.dist}` : ''}`))].slice(0, 2)
  const icon = fit.map((l) => l.themes[t]?.icon).find(Boolean) ?? 'pin'
  // Коллаж сворачивается в шапку при скролле
  const [scrolled, setScrolled] = useState(false)
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => { const y = e.currentTarget.scrollTop; setScrolled((v) => (y > 230 ? true : y < 180 ? false : v)) }
  const head = s.vhead === 'collage' && scrolled

  return (
    <>
      <div className={`screen vibe-scr vmode-${s.vhead}`} style={{ ['--tc' as string]: THEMES[t].color }} onScroll={onScroll}>
        <div className="pse-head vibe-head">
          <button className="back" aria-label="Назад" onClick={() => d({ type: 'nav', screen: s.vibeFrom })}><img src="./prod/arrow-left24.svg" width={24} height={24} alt="" /></button>
          <b>{head ? name : 'Подборка по вайбу'}</b>
          {(s.vhead !== 'card' || head) && <button className="vshare-ico" aria-label="Поделиться подборкой" onClick={share}><Icon name="link" size={20} /></button>}
        </div>

        <div className="vtabs" role="tablist" aria-label="Вайб">
          {THEME_ORDER.map((id) => (
            <button key={id} role="tab" aria-selected={id === t} className="vtab" style={{ ['--tc' as string]: THEMES[id].color }} onClick={() => d({ type: 'vibe', id })}>
              <ThemeMark id={id} size={22} />{themeName(THEMES[id], tone)}
            </button>
          ))}
        </div>

        {s.vhead === 'card' && <>
          {/* Открытка = шапка: то же, что получит друг (реф «Поделиться темой») */}
          <section className="vh-card">
            <span className="vh-pill"><ThemeMark id={t} size={28} />{name}</span>
            <h2>{count}</h2>
            <p>у м. {place} · снять надолго</p>
            <div className="vh-photos">{photos.map((src) => <i key={src} style={{ backgroundImage: `url(${src})` }} />)}</div>
            {proofs[0] && <p className="vh-proof"><Icon name={icon} size={16} />{proofs[0]}</p>}
          </section>
          <div className="vh-send">
            <span>Отправить</span>
            {APPS.map(([a, l, c]) => <button key={a} type="button" aria-label={a} style={{ background: c }} onClick={() => send(a)}>{l}</button>)}
            <button type="button" aria-label="Ссылка" className="copy" onClick={share}><Icon name="link" size={18} /></button>
          </div>
        </>}

        {s.vhead === 'list' && <>
          {/* Плейлист: обложка-стопка слева, цифры справа, «Поделиться» — главная кнопка */}
          <section className="vh-list">
            <span className="vh-cover" aria-hidden="true">{photos.map((src, i) => <i key={src} style={{ backgroundImage: `url(${src})`, zIndex: 3 - i }} />)}</span>
            <div><small>Подборка</small><h2>{name}</h2><p>у {at} · {count}</p></div>
          </section>
          <div className="vh-acts">
            <button type="button" className="vh-main" onClick={share}><Icon name="link" size={18} />Поделиться подборкой</button>
            <button type="button" className="vh-save" aria-label="Сохранить подборку" onClick={() => d({ type: 'toast', text: 'Подборка сохранена в избранное', theme: t })}><Icon name="heart" size={20} /></button>
          </div>
          <div className="vh-proofs">{proofs.map((x) => <span key={x}><Icon name={icon} size={14} />{x}</span>)}</div>
        </>}

        {s.vhead === 'collage' && <>
          {/* Коллаж: веер фото, заголовок на белом; при скролле сворачивается в шапку «Тема · 🔗» */}
          <section className="vh-collage">
            <div className="vh-fan" aria-hidden="true">{photos.map((src) => <i key={src} style={{ backgroundImage: `url(${src})` }} />)}</div>
            <h2>{name}</h2>
            <p>у {at} · {count}</p>
            <div className="vh-proofs center">{proofs.map((x) => <span key={x}><Icon name={icon} size={14} />{x}</span>)}</div>
            <button type="button" className="vh-out" onClick={share}><Icon name="link" size={18} />Поделиться</button>
          </section>
        </>}

        <p className="vh-cap">Подходящие у {at} — первыми · <button type="button" onClick={() => d({ type: 'toast', text: 'Отбираем по карте и описанию: что рядом и сколько идти пешком' })}>Как отбираем</button></p>

        {fit.map((l) => (
          <ProdSnippet key={l.id} l={l} saved={s.saved.includes(l.id)} onSave={() => d({ type: 'save', id: l.id })} onOpen={() => d({ type: 'open', id: l.id })}
            onWrite={() => d({ type: 'toast', text: 'Чат в прототипе не открывается' })} />
        ))}

        <button type="button" className="vall" onClick={() => d({ type: 'go', place })}>
          <span>Все {rub(BROAD_TOTAL)} объявлений у {at}<small>Обычная выдача по запросу, без подборки</small></span>
          <img src="./prod/chevron-right16.svg" width={16} height={16} alt="" />
        </button>
      </div>
      <TabBar />
      <ShareCollectionSheet ids={[t]} place={place} />
    </>
  )
}
