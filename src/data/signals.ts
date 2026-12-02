/** Сигналы для вставок в выдаче: I2 — тема по поведению, I3 — паспорт района. */
import type { Listing } from './listings'
import { THEME_ORDER, type ThemeId } from './themes'

/** Тема, общая для 2+ сохранённых или открытых объявлений (кроме отклонённых). Ничья — по порядку тем. */
export function signalTheme(listings: Listing[], ids: number[], dismissed: ThemeId[]): ThemeId | null {
  const touched = listings.filter((l) => ids.includes(l.id))
  let best: ThemeId | null = null
  let bestN = 1
  for (const t of THEME_ORDER) {
    if (dismissed.includes(t)) continue
    const n = touched.filter((l) => l.themes[t]).length
    if (n > bestN) { best = t; bestN = n }
  }
  return best
}

export interface DistrictFact { theme: ThemeId; text: string }

const DISTRICT_ORDER: ThemeId[] = ['park', 'life', 'water', 'study', 'near']
const mins = (d?: string) => Number(d?.match(/(\d+)/)?.[1] ?? 999)

/** Паспорт района: по одному ближайшему доказательству на тему окружения */
export function districtFacts(listings: Listing[]): DistrictFact[] {
  return DISTRICT_ORDER.flatMap((t) => {
    const proofs = listings.map((l) => l.themes[t]).filter((p) => p?.dist)
    if (!proofs.length) return []
    const p = proofs.sort((a, b) => mins(a!.dist) - mins(b!.dist))[0]!
    return [{ theme: t, text: `${p.what.split(",")[0]} · ${p.dist!.replace(" пешком", "")}` }]
  })
}
