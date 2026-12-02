/** Таб-бар по прод-макету (TabBar / Mobile): иконки 28, подписи 10, бейдж на «Главной». */
const TABS: [string, string][] = [
  ['Главная', 'tab-home.svg'],
  ['Поиск', 'tab-search.svg'],
  ['Избранное', 'tab-fav.svg'],
  ['Сообщения', 'tab-chat.svg'],
  ['Кабинет', 'tab-account.svg'],
]

export function ProdTabBar() {
  return (
    <nav className="ptab" aria-label="Навигация">
      {TABS.map(([t, f]) => (
        <div key={t} className={t === 'Поиск' ? 'on' : ''}>
          <span className="ico"><img src={`./prod/${f}`} width={28} height={28} alt="" />{t === 'Главная' && <b>2</b>}</span>
          <span>{t}</span>
        </div>
      ))}
    </nav>
  )
}
