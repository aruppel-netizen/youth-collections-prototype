/** Таб-бар как в проде (TabBar из «Совместных поисков»), активна «Поиск». */
const TABS: [string, string][] = [
  ['Главная', 'M4 11l8-6.5 8 6.5V20h-5.5v-5h-5v5H4z'],
  ['Поиск', 'M10.5 17a6.5 6.5 0 1 1 0-13 6.5 6.5 0 0 1 0 13zM15.5 15.5L20 20'],
  ['Избранное', 'M12 20s-7.6-4.6-9.5-9.3C1.1 7.4 3.3 4 6.9 4c2 0 3.6 1.1 5.1 2.9C13.5 5.1 15.1 4 17.1 4c3.6 0 5.8 3.4 4.4 6.7C19.6 15.4 12 20 12 20z'],
  ['Сообщения', 'M4 5.5h16v11H9l-4 3.5v-3.5H4z'],
  ['Кабинет', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c1-3.6 4-5.5 7.5-5.5s6.5 1.9 7.5 5.5'],
]

export function ProdTabBar() {
  return (
    <nav className="tabbar" aria-label="Навигация">
      {TABS.map(([t, d]) => (
        <div key={t} className={t === 'Поиск' ? 'on' : ''}>
          <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden>
            <path d={d} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{t}</span>
        </div>
      ))}
    </nav>
  )
}
