/**
 * «Поделиться подборкой» — одна шторка для выдачи с выбранными темами (U, R1, D…) и для подборки по вайбу (A).
 * Делимся общей подборкой: всеми выбранными вайбами сразу («Рядом парк + Всё рядом»), местом и фильтрами запроса.
 * Получатель открывает ту же выдачу: подходящие первыми, остальное ниже — ничего не скрыто.
 */
import { THEMES, type ThemeId } from '../data/themes'
import { COVER, collectionLink } from '../data/collections'
import { PLACE_GEN } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Icon } from './Icon'

export function ShareCollectionSheet({ ids, place }: { ids: ThemeId[]; place: string }) {
  const { s, d, tone } = useStore()
  if (s.sheet !== 'shareCol' || !ids.length) return null
  const close = () => d({ type: 'sheet', id: null })
  const link = collectionLink(place, ids)
  const title = ids.map((t) => themeName(THEMES[t], tone)).join(' + ')
  const n = ids.reduce((a, t) => a + THEMES[t].total, 0).toLocaleString('ru-RU')
  const send = (where: string) => { close(); d({ type: 'toast', text: where === 'copy' ? `Ссылка скопирована · ${link}` : `Отправили подборку в ${where}`, theme: ids[0] }) }
  return (
    <>
      <div className="backdrop" onClick={close} />
      <div className="sheet rsheet" role="dialog" aria-label="Поделиться подборкой">
        <div className="grab" />
        <b className="sheet-title">Поделиться подборкой</b>
        <div className="shc-card">
          <span className="shc-stack" aria-hidden="true">{ids.slice(0, 3).map((t, i) => <i key={t} style={{ backgroundImage: `url(${COVER[t]})`, zIndex: 3 - i }} />)}</span>
          <span className="shc-tx"><b>{title}</b><small>у {PLACE_GEN[place] ?? place} · снять надолго · до 75 000 ₽</small><small>{n} подходят — первыми, остальное ниже</small></span>
        </div>
        <div className="shc-link"><Icon name="link" size={16} /><span>{link}</span></div>
        <div className="shc-apps">
          {['Telegram', 'WhatsApp', 'ВКонтакте'].map((a) => <button key={a} type="button" onClick={() => send(a)}><span className="shc-app" />{a}</button>)}
          <button type="button" onClick={() => send('copy')}><span className="shc-app copy"><Icon name="link" size={20} /></span>Ссылка</button>
        </div>
        <p className="shc-note">Друг откроет эту же выдачу, без входа в аккаунт. Ваши сохранённые и история не передаются.</p>
      </div>
    </>
  )
}
