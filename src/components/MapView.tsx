/** Условная карта района Савёловской. Слои «Вайб района» рисуются поверх, пины подсвечиваются по активным темам. */
import { THEMES } from '../data/themes'
import { useStore } from '../state/store'
import { pinColor } from '../data/pinColor'

export function MapView({ viewBox = '0 0 375 768', interactive = true }: { viewBox?: string; interactive?: boolean }) {
  const { s, d, active, score, listings } = useStore()
  const L = new Set(s.layers)
  const dots = (id: 'life' | 'near', pts: [number, number][]) =>
    L.has(id) && pts.map(([x, y]) => <circle key={`${id}${x}${y}`} cx={x} cy={y} r="6" fill={THEMES[id].color} stroke="#fff" strokeWidth="2" />)
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Карта района Савёловской">
      <rect width="375" height="768" fill="#f2efe7" />
      <g stroke="#fff" strokeWidth="10" fill="none"><path d="M0 200h375M0 340h375M0 480h375M90 0v768M210 0v768M310 0v768" /></g>
      <g stroke="#f7d98b" strokeWidth="16" fill="none"><path d="M-20 600 400 120" /><path d="M0 270h375" /></g>
      <g fill="#e6e2d6">{Array.from({ length: 18 }, (_, i) => <rect key={i} x={(i % 6) * 62 + 8} y={Math.floor(i / 6) * 150 + 120} width="44" height="54" rx="4" />)}</g>
      <path d="M0 560c80-30 150-10 230 20s110 40 145 30" stroke="#b9dff0" strokeWidth="16" fill="none" />
      <g fill="#c8e6cd"><path d="M40 120h90v70H40z" /><path d="M250 420h110v90H250z" /></g>
      <text x="188" y="262" fontSize="13" fontWeight="700" fill="#8a7f68">Бутырская ул.</text>
      <g transform="translate(176 300)"><circle r="9" fill="#a8a8a8" /><text y="4" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">М</text></g>
      <text x="190" y="322" fontSize="12" fill="#5f6b85">Савёловская</text>
      {L.has('park') && <g fill={THEMES.park.color} opacity=".55"><path d="M40 120h90v70H40z" /><path d="M250 420h110v90H250z" /><circle cx="210" cy="300" r="22" /></g>}
      {L.has('water') && <path d="M375 380c-60 10-80 60-150 70s-120 60-225 50" stroke={THEMES.water.color} strokeWidth="22" fill="none" opacity=".7" />}
      {dots('life', [[260, 240], [275, 262], [240, 258], [300, 215], [315, 195]])}
      {dots('near', [[180, 290], [150, 170], [330, 215], [128, 250], [200, 320]])}
      {L.has('study') && ([[100, 330], [140, 140], [130, 215]] as const).map(([x, y]) => (
        <g key={`st${x}`} transform={`translate(${x - 11} ${y - 11})`}><rect width="22" height="22" rx="6" fill={THEMES.study.color} /><path d="M4 9l7-4 7 4-7 4z" fill="#fff" /></g>
      ))}
      {listings.map((l) => {
        const match = active.length ? score(l) > 0 : true
        if (!match) return <circle key={l.id} cx={l.x} cy={l.y} r="5" fill="#9aa4bb" stroke="#fff" strokeWidth="2" />
        const sel = s.pin === l.id, tc = pinColor(l, active), hi = !!tc
        return (
          <g key={l.id} className="pinb" onClick={interactive ? () => d({ type: 'pin', id: l.id }) : undefined}>
            <rect x={l.x - 34} y={l.y - 28} width="68" height="24" rx="12" fill={sel ? '#152242' : tc ?? '#fff'} stroke={hi || sel ? 'none' : '#d4d9e3'} />
            <text x={l.x} y={l.y - 11.5} fontSize="12" fontWeight="700" textAnchor="middle" fill={hi || sel ? '#fff' : '#152242'}>{Math.round(l.price / 1000)} тыс.</text>
            <circle cx={l.x} cy={l.y} r="4" fill={tc ?? '#2f9e55'} />
          </g>
        )
      })}
    </svg>
  )
}
