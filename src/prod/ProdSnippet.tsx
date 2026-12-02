/**
 * Сниппет выдачи по прод-макету (Figma «Молодежная история», List / Default 158:17196):
 * брендинг продавца, галерея (главное фото 188 + три фото 60), цена 22, параметры, адрес, метро и пешком, кнопки.
 * Отличие от прода по правилу продукта: главное действие — «Написать», «Позвонить» — вторичная.
 */
import { useState, type ReactNode } from 'react'
import { LISTINGS, type Listing } from '../data/listings'

const ic = (n: string) => `./prod/${n}`
const rub = (n: number) => n.toLocaleString('ru-RU')
const roomsLabel = (r: string) => (r === 'Студия' ? 'Студия' : `${r} кв.`)

export function ProdSnippet({ l, badges, onOpen, onWrite }: {
  l: Listing
  /** Бейджи-доказательства темы — под метро */
  badges?: ReactNode
  onOpen: () => void
  onWrite?: () => void
}) {
  const [saved, setSaved] = useState(false)
  const i = LISTINGS.findIndex((x) => x.id === l.id)
  const extra = [1, 2, 3].map((k) => LISTINGS[(i + k) % LISTINGS.length].photo)
  return (
    <article className="ps">
      {!l.owner && (
        <div className="ps-seller">
          <img className="ps-logo" src={ic('seller-agency.png')} width={40} height={40} alt="" />
          <div>
            <div className="ps-seller-name">Савёловский двор <img src={ic('verified16.svg')} width={16} height={16} alt="Проверенный" /></div>
            <div className="ps-seller-type">Агентство недвижимости</div>
          </div>
        </div>
      )}
      <div className="ps-gallery" onClick={onOpen}>
        <div className="ps-main" style={{ backgroundImage: `url(${l.photo})` }}>
          <span className="ps-toner" />
          <span className="ps-acts">
            <button type="button" aria-label={saved ? 'Убрать из избранного' : 'В избранное'} className={saved ? 'on' : ''}
              onClick={(e) => { e.stopPropagation(); setSaved(!saved) }}>
              <img src={ic('favorite-off32.svg')} width={32} height={32} alt="" />
            </button>
            <button type="button" aria-label="Ещё" onClick={(e) => e.stopPropagation()}><img src={ic('more32.svg')} width={32} height={32} alt="" /></button>
          </span>
          <img className="ps-pager" src={ic('paginator.svg')} width={50} height={8} alt="" />
        </div>
        <div className="ps-extra">{extra.map((p) => <span key={p} style={{ backgroundImage: `url(${p})` }}><i /></span>)}</div>
      </div>
      <div className="ps-info" onClick={onOpen}>
        <div className="ps-price">{rub(l.price)} ₽/мес.</div>
        <div className="ps-params">{roomsLabel(l.rooms)} ･ {l.area} м² ･ {l.floor} этаж</div>
        <div className="ps-addr">{l.addr}, Москва</div>
        <div className="ps-transport">
          <span><img src="./rent/card-metro-moscow.svg" width={16} height={16} alt="" />{l.metro}</span>
          <span><img src={ic('walk16.svg')} width={16} height={16} alt="" />{l.min} мин.</span>
        </div>
      </div>
      {badges && <div className="ps-badges">{badges}</div>}
      <div className="ps-btns">
        <button type="button" className="ps-btn secondary"><img src={ic('phone16.svg')} width={16} height={16} alt="" />Позвонить</button>
        <button type="button" className="ps-btn primary" onClick={onWrite}><img src={ic('message16.svg')} width={16} height={16} alt="" />Написать</button>
      </div>
    </article>
  )
}
