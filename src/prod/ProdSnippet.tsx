/**
 * Сниппет выдачи как в проде («Basic card» из «Совместных поисков», 1F):
 * фото 188 с градиентом и пагинатором, «ещё» и сердце, цена, параметры, адрес, метро и пешком.
 * Отличие от донора: главное действие — «Написать» (правило продукта), «Позвонить» — вторичная.
 */
import { useState, type ReactNode } from 'react'
import type { Listing } from '../data/listings'

const ic = (n: string) => `./rent/${n}.svg`
const rub = (n: number) => n.toLocaleString('ru-RU')

export function ProdSnippet({ l, badges, top, onOpen, onWrite }: {
  l: Listing
  /** Бейджи-доказательства темы — под метро */
  badges?: ReactNode
  /** Над фото (не шапка темы) */
  top?: ReactNode
  onOpen: () => void
  onWrite?: () => void
}) {
  const [saved, setSaved] = useState(false)
  return (
    <article className="rc">
      {top}
      <div className="rc__photo" style={{ backgroundImage: `url(${l.photo})` }} onClick={onOpen}>
        <span className="rc__toner" />
        <img className="rc__pager" src={ic('card-paginator')} width={50} height={8} alt="" />
        <span className="rc__acts">
          <button type="button" className="rc__act" aria-label="Ещё" onClick={(e) => e.stopPropagation()}>
            <img src={ic('card-more-dark')} width={16} height={16} alt="" />
          </button>
          <button type="button" className={`rc__act rc__fav${saved ? '' : ' is-off'}`} aria-label={saved ? 'Убрать из избранного' : 'В избранное'}
            onClick={(e) => { e.stopPropagation(); setSaved(!saved) }}>
            {saved ? <img src={ic('card-heart-on')} width={16} height={16} alt="" /> : <img src={ic('fav-off-light')} width={32} height={32} alt="" />}
          </button>
        </span>
      </div>
      <div className="rc__info" onClick={onOpen}>
        <div className="rc__price">{rub(l.price)} ₽ /месяц</div>
        <div className="rc__params">{l.rooms} ･ {l.area} м² ･ {l.floor.replace('/', ' из ')} этаж</div>
        <div className="rc__addr">{l.addr}, Москва</div>
        <div className="rc__transport">
          <span><img src={ic('card-metro-moscow')} width={16} height={16} alt="" />{l.metro}</span>
          <span><img src={ic('card-walk')} width={16} height={16} alt="" />{l.min} мин.</span>
        </div>
      </div>
      {badges && <div className="rc__badges">{badges}</div>}
      <div className="rc__btns">
        <button type="button" className="rc__btn rc__btn--secondary"><img src={ic('card-phone')} width={16} height={16} alt="" />Позвонить</button>
        <button type="button" className="rc__btn rc__btn--primary" onClick={onWrite}><img src={ic('card-message')} width={16} height={16} alt="" />Написать</button>
      </div>
    </article>
  )
}
