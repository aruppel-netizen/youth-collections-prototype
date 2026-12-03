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

export function VibeScreen() {
  const { s, d, tone } = useStore()
  const t = s.vibe
  const place = s.vibePlace
  const fit = LISTINGS.filter((l) => l.themes[t])
  const share = () => d({ type: 'sheet', id: 'shareCol' })

  return (
    <>
      <div className="screen vibe-scr" style={{ ['--tc' as string]: THEMES[t].color }}>
        <div className="pse-head vibe-head">
          <button className="back" aria-label="Назад" onClick={() => d({ type: 'nav', screen: s.vibeFrom })}><img src="./prod/arrow-left24.svg" width={24} height={24} alt="" /></button>
          <b>Подборка по вайбу</b>
          <button className="vshare-ico" aria-label="Поделиться подборкой" onClick={share}><Icon name="link" size={20} /></button>
        </div>

        <div className="vtabs" role="tablist" aria-label="Вайб">
          {THEME_ORDER.map((id) => (
            <button key={id} role="tab" aria-selected={id === t} className="vtab" style={{ ['--tc' as string]: THEMES[id].color }} onClick={() => d({ type: 'vibe', id })}>
              <ThemeMark id={id} size={22} />{themeName(THEMES[id], tone)}
            </button>
          ))}
        </div>

        <div className="vhero" style={{ backgroundImage: `url(${COVER[t]})` }}>
          <span className="vhero-n">{flatsLabel(t)} в Москве</span>
          <h2>{themeName(THEMES[t], tone)}<br /><small>у {PLACE_GEN[place] ?? place}</small></h2>
        </div>
        <div className="vmeta">
          <p>{fit.length} рядом · аренда надолго. Отбираем по карте и описанию: что рядом и сколько идти пешком.</p>
          <button type="button" className="vshare" onClick={share}><Icon name="link" size={16} />Поделиться подборкой</button>
        </div>

        {fit.map((l) => (
          <ProdSnippet key={l.id} l={l} saved={s.saved.includes(l.id)} onSave={() => d({ type: 'save', id: l.id })} onOpen={() => d({ type: 'open', id: l.id })}
            onWrite={() => d({ type: 'toast', text: 'Чат в прототипе не открывается' })} />
        ))}

        <button type="button" className="vall" onClick={() => d({ type: 'go', place })}>
          <span>Все {rub(BROAD_TOTAL)} объявлений у {PLACE_GEN[place] ?? place}<small>Обычная выдача по запросу, без подборки</small></span>
          <img src="./prod/chevron-right16.svg" width={16} height={16} alt="" />
        </button>
      </div>
      <TabBar />
      <ShareCollectionSheet ids={[t]} place={place} />
    </>
  )
}
