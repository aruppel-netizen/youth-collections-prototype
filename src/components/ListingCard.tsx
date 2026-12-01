import type { Listing } from '../data/listings'
import { useStore } from '../state/store'
import { Room } from './Art'
import { Icon } from './Icon'
import { ProofBadge } from './ThemeUI'

export const rub = (n: number) => n.toLocaleString('ru-RU')

export function ListingCard({ l }: { l: Listing }) {
  const { s, d, active } = useStore()
  const proofs = active.filter((t) => l.themes[t])
  return (
    <button className="lcard" onClick={() => d({ type: 'open', id: l.id })}>
      <div className="ph">
        <Room pal={l.pal} />
        {s.seen.includes(l.id) && <span className="seen">Уже смотрели</span>}
        {l.owner && <span className="own">Собственник</span>}
      </div>
      <div className="price">{rub(l.price)} ₽/мес.</div>
      <div className="params">{l.rooms} · {l.area} м² · {l.floor} этаж</div>
      <div className="addr">{l.addr}</div>
      <div className="metro"><span className="m">М</span>{l.metro} <span className="muted">· {l.min} мин. пешком</span></div>
      {proofs.length > 0 && <div className="proofs">{proofs.map((t) => <ProofBadge key={t} id={t} proof={l.themes[t]!} />)}</div>}
      <div className="acts"><span className="btn p"><Icon name="chat" />Написать</span><span className="btn s"><Icon name="phone" />Позвонить</span></div>
    </button>
  )
}
