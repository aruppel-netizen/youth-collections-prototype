/** Иллюстрации-заглушки: комната вместо фото и сцена-обложка темы для бренда «Сториз». */
import type { ThemeId } from '../data/themes'
import { THEMES } from '../data/themes'

const PALS = [
  ['#e9dccb', '#c49a6c', '#5d7a6a'], ['#cfe0e8', '#8b6b4e', '#d9895b'], ['#f1e6d6', '#b08a62', '#4f6d8f'], ['#dfe3ea', '#6c5a4a', '#c9a45b'],
  ['#e8e1f0', '#9a7b5b', '#6b8f71'], ['#f4ead9', '#a77b52', '#b45f4a'], ['#d9e6dc', '#7d644d', '#4e6a9a'], ['#efe2d2', '#b99067', '#7a8f5a'],
]

export function Room({ pal }: { pal: number }) {
  const [wall, floor, sofa] = PALS[pal % PALS.length]
  const wx = 40 + ((pal * 13) % 60)
  return (
    <svg viewBox="0 0 375 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="375" height="190" fill={wall} />
      <rect x={wx} y="22" width="120" height="96" rx="4" fill="#fff" opacity=".9" />
      <rect x={wx + 6} y="28" width="108" height="84" fill="#bfe0f2" />
      <path d={`M${wx + 6} 112 l40-30 30 18 38-26 v38z`} fill="#9ccbb0" opacity=".8" />
      <rect y="140" width="375" height="50" fill={floor} />
      <rect x="190" y="104" width="150" height="44" rx="10" fill={sofa} />
      <rect x="196" y="88" width="138" height="26" rx="10" fill={sofa} opacity=".85" />
      <rect x="200" y="148" width="8" height="10" fill="#3a3a3a" />
      <rect x="322" y="148" width="8" height="10" fill="#3a3a3a" />
      <rect x="24" y="120" width="18" height="22" rx="3" fill="#8a5a3c" />
      <circle cx="33" cy="108" r="16" fill="#4f8a5b" />
      <circle cx="25" cy="98" r="10" fill="#5fa06b" />
    </svg>
  )
}

/** Сцена района для обложки темы: узнаваемый сюжет на цвете темы */
export function ThemeCover({ id }: { id: ThemeId }) {
  const c = THEMES[id].color
  const scenes: Record<ThemeId, React.ReactNode> = {
    park: <><rect y="62" width="100" height="38" fill="#6fbf7e" /><circle cx="28" cy="52" r="18" fill="#2f8a49" /><circle cx="62" cy="46" r="22" fill="#3aa358" /><rect x="26" y="60" width="4" height="14" fill="#5b3a26" /><rect x="60" y="62" width="4" height="14" fill="#5b3a26" /></>,
    near: <><rect x="10" y="40" width="26" height="60" fill="#fff" opacity=".9" /><rect x="40" y="28" width="22" height="72" fill="#fff" opacity=".75" /><rect x="66" y="48" width="26" height="52" fill="#fff" opacity=".9" /><rect x="14" y="70" width="18" height="12" fill="#ffd166" /><rect x="70" y="76" width="18" height="10" fill="#ffd166" /></>,
    life: <><rect width="100" height="100" fill="#2b1840" /><circle cx="22" cy="30" r="5" fill="#ffd166" /><circle cx="50" cy="22" r="4" fill="#fff" /><circle cx="78" cy="34" r="6" fill="#ff7ab6" /><rect x="10" y="58" width="80" height="42" fill="#3d2458" /><rect x="18" y="66" width="12" height="10" fill="#ffd166" /><rect x="44" y="66" width="12" height="10" fill="#ff7ab6" /><rect x="70" y="66" width="12" height="10" fill="#ffd166" /></>,
    study: <><rect x="16" y="44" width="68" height="56" fill="#fff" opacity=".92" /><path d="M10 46 50 22l40 24z" fill="#fff" /><rect x="24" y="56" width="8" height="32" fill={c} opacity=".5" /><rect x="46" y="56" width="8" height="32" fill={c} opacity=".5" /><rect x="68" y="56" width="8" height="32" fill={c} opacity=".5" /></>,
    water: <><rect y="56" width="100" height="44" fill="#0f7fa6" /><path d="M0 64c10-6 20-6 30 0s20 6 30 0 20-6 40 0" stroke="#bfeaf6" strokeWidth="3" fill="none" /><path d="M0 80c10-6 20-6 30 0s20 6 30 0 20-6 40 0" stroke="#bfeaf6" strokeWidth="3" fill="none" /><circle cx="76" cy="28" r="10" fill="#ffe08a" /></>,
    ready: <><rect y="70" width="100" height="30" fill="#c99560" /><rect x="18" y="50" width="64" height="24" rx="8" fill="#fff" /><rect x="22" y="40" width="56" height="16" rx="6" fill="#fff" opacity=".85" /><rect x="72" y="20" width="16" height="22" rx="3" fill="#fff" opacity=".7" /></>,
  }
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="100" height="100" fill={c} />
      {scenes[id]}
    </svg>
  )
}
