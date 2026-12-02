/** Брендированные элементы темы: чипс, пиктограмма, бейдж-доказательство. Вид зависит от бренд-направления. */
import type { ThemeId } from '../data/themes'
import { THEMES } from '../data/themes'
import type { Proof } from '../data/listings'
import { themeName } from '../brand/brands'
import { useStore } from '../state/store'
import { Icon } from './Icon'
import { ThemeCover } from './Art'

export function ThemeMark({ id, size = 22 }: { id: ThemeId; size?: number }) {
  const t = THEMES[id]
  return (
    <span className="tmark" style={{ background: t.color, width: size, height: size }}>
      <Icon name={t.icon} size={Math.round(size * 0.6)} />
    </span>
  )
}

export function ThemeChip({ id, pressed, onClick, count, className = '' }: {
  id: ThemeId; pressed: boolean; onClick: () => void; count?: number; className?: string
}) {
  const { brand, tone } = useStore()
  const t = THEMES[id]
  const label = themeName(t, tone)
  if (brand.chip === 'story') {
    return (
      <button className={`story ${className}`} aria-pressed={pressed} onClick={onClick} style={{ ['--tc' as string]: t.color }}>
        <span className="ring"><span className="cover"><ThemeCover id={id} /></span></span>
        <span className="lbl">{label}</span>
      </button>
    )
  }
  if (brand.chip === 'sticker') {
    return (
      <button className={`tchip sticker ${className}`} aria-pressed={pressed} onClick={onClick} style={{ ['--tc' as string]: t.color }}>
        <Icon name={t.icon} size={15} />{label}{count !== undefined && <small>{count}</small>}
      </button>
    )
  }
  return (
    <button className={`tchip ${className}`} aria-pressed={pressed} onClick={onClick}>
      <ThemeMark id={id} />{label}{count !== undefined && <small>{count}</small>}
    </button>
  )
}

export function ProofBadge({ id, proof }: { id: ThemeId; proof: Proof }) {
  const { brand } = useStore()
  const t = THEMES[id]
  const text = proof.dist ? `${proof.what} — ${proof.dist}` : proof.what
  if (brand.badge === 'sticker') {
    return <span className="proof sticker" style={{ background: t.color }}><Icon name={proof.icon} size={14} />{text}</span>
  }
  return <span className="proof" style={{ background: `${t.color}16`, color: t.color }}><Icon name={proof.icon} size={14} />{text}</span>
}

export const themesLabel = (ids: ThemeId[], tone: Parameters<typeof themeName>[1]) =>
  ids.map((id) => `«${themeName(THEMES[id], tone)}»`).join(', ')
