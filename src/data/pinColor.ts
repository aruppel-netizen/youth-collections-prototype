/** Цвет подходящего пина на карте — цвет первой подходящей темы (бренд темы), а не синий действий. */
import type { Listing } from './listings'
import { THEMES, type ThemeId } from './themes'

export function pinColor(l: Listing, active: ThemeId[]): string | null {
  const t = active.find((id) => l.themes[id])
  return t ? THEMES[t].color : null
}
