/**
 * Брендированные элементы темы: пиктограмма, чипс, бейдж-доказательство, шапка темы.
 * Форма — от стиля (обводка / стикер / сториз), интенсивность — от громкости (`look`).
 */
import type { ThemeId } from '../data/themes'
import { THEMES } from '../data/themes'
import type { Proof } from '../data/listings'
import { themeName } from '../brand/brands'
import type { Look } from '../brand/look'
import { useStore } from '../state/store'
import { Icon } from './Icon'
import { ThemeCover } from './Art'

const tc = (id: ThemeId) => ({ ['--tc' as string]: THEMES[id].color })

export function ThemeMark({ id, size = 22 }: { id: ThemeId; size?: number }) {
  const t = THEMES[id]
  return (
    <span className="tmark" style={{ background: t.color, width: size, height: size }}>
      <Icon name={t.icon} size={Math.round(size * 0.6)} />
    </span>
  )
}

/** Пиктограмма темы: на «тихо» — только цветная иконка, иначе — иконка в цветном кружке */
export function Glyph({ id, fill, size = 22 }: { id: ThemeId; fill: Look['chipFill']; size?: number }) {
  if (fill === 'none') return <span className="tglyph" style={tc(id)}><Icon name={THEMES[id].icon} size={Math.round(size * 0.75)} /></span>
  return <ThemeMark id={id} size={size} />
}

export function ThemeChip({ id, pressed, onClick, count, className = '', lookOverride }: {
  id: ThemeId; pressed: boolean; onClick: () => void; count?: number; className?: string
  /** Тему только предлагаем — чипс тише (см. `quieter`) */
  lookOverride?: Look
}) {
  const { brand, tone, look } = useStore()
  const L = pressed ? look : (lookOverride ?? look)
  const label = themeName(THEMES[id], tone)
  const motion = L.motion ? ' motion' : ''
  if (brand.chip === 'story') {
    return (
      <button className={`story cover-${L.cover}${motion} ${className}`} aria-pressed={pressed} onClick={onClick} style={{ ...tc(id), ['--ss' as string]: `${L.storySize}px` }}>
        <span className="ring"><span className="cover"><ThemeCover id={id} /></span></span>
        <span className="lbl">{label}</span>
      </button>
    )
  }
  const shape = brand.chip === 'sticker' ? 'sticker' : 'pill'
  return (
    <button className={`tchip ${shape} fill-${L.chipFill}${motion} ${className}`} aria-pressed={pressed} onClick={onClick} style={tc(id)}>
      {shape === 'sticker' || L.chipFill === 'solid' ? <Icon name={THEMES[id].icon} size={15} /> : <Glyph id={id} fill={L.chipFill} />}
      {label}{count !== undefined && <small>{count}</small>}
    </button>
  )
}

export function ProofBadge({ id, proof }: { id: ThemeId; proof?: Proof }) {
  const { look } = useStore()
  if (!proof) return null
  const text = proof.dist ? `${proof.what} — ${proof.dist}` : proof.what
  return <span className={`proof fill-${look.badgeFill}`} style={tc(id)}><Icon name={proof.icon} size={14} />{text}</span>
}

/** Шапка выбранной темы над выдачей: «Подходят под …» + «Следить» */
export function ThemeHeader({ ids, fit, followed, onFollow, hintCls = '' }: { ids: ThemeId[]; fit?: number; followed: boolean; onFollow: () => void; hintCls?: string }) {
  const { look, tone } = useStore()
  const main = ids[0]
  return (
    <div className={`thead bg-${look.headerBg}`} style={tc(main)}>
      {look.headerBg === 'pattern' && (
        <span className="tpattern" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <Icon key={i} name={THEMES[main].icon} size={18} />)}</span>
      )}
      {look.cover === 'full' && <span className="tcover"><ThemeCover id={main} /></span>}
      <div className="t"><b>{fit !== undefined ? `${fit.toLocaleString('ru-RU')} подходят` : 'Подходят'} под {themesLabel(ids, tone)}</b>Сначала подходящие, остальные ниже. Новые — в первые часы</div>
      <button className={`follow${hintCls}`} aria-pressed={followed} onClick={onFollow}><Icon name={followed ? 'check' : 'bell'} size={16} />{followed ? 'Следите' : 'Следить'}</button>
    </div>
  )
}

export const themesLabel = (ids: ThemeId[], tone: Parameters<typeof themeName>[1]) =>
  ids.map((id) => `«${themeName(THEMES[id], tone)}»`).join(', ')
