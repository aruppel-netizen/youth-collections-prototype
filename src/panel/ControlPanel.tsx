/** Панель модератора: концепты, бренд-направления, сценарии старта. */
import { useState } from 'react'
import { CONCEPTS, CONCEPT_ORDER } from '../concepts/registry'
import { BRANDS, BRAND_ORDER } from '../brand/brands'
import { THEMES, THEME_ORDER } from '../data/themes'
import { useStore } from '../state/store'
import { Icon } from '../components/Icon'
import { ThemeMark } from '../components/ThemeUI'

const SCEN = [['search', 'Начать с поиска'], ['broad', 'Широкая выдача'], ['empty', 'Пустая выдача'], ['map', 'Карта'], ['filters', 'Фильтры'], ['reset', 'Сбросить всё']] as const

export function ControlPanel() {
  const { s, d } = useStore()
  const c = CONCEPTS[s.concept]
  const b = BRANDS[s.brand]
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* буфер недоступен */ }
  }

  return (
    <aside className="panel" aria-label="Концепты и бренд">
      <h1>Тематические подборки: концепты</h1>
      <p className="sub">Сборка для UX-теста и ком-дизайнеров. Аренда надолго, Москва, 18–35.</p>
      <div className="path"><b>Сквозной путь:</b> сигнал в поиске → тема → слой на карте → доказательство в карточке</div>

      <h2>Точка входа</h2>
      <div className="vars">
        {CONCEPT_ORDER.map((id) => {
          const v = CONCEPTS[id]
          return (
            <button key={id} className="var" aria-pressed={s.concept === id} onClick={() => d({ type: 'concept', id })}>
              <span className="k">{v.key}</span><span><strong>{v.name}</strong><span>{v.desc}</span></span>
            </button>
          )
        })}
      </div>
      <dl className="info">
        <dt>Гипотеза</dt><dd>{c.hypothesis}</dd>
        <dt>Сигнал</dt><dd>{c.signal}</dd>
        <dt>Смотрим</dt><dd>{c.check}</dd>
      </dl>

      <h2>Бренд</h2>
      <div className="brands">
        {BRAND_ORDER.map((id) => (
          <button key={id} className="brandbtn" aria-pressed={s.brand === id} onClick={() => d({ type: 'brand', id })}>{BRANDS[id].name}</button>
        ))}
      </div>
      <p className="bdesc">{b.desc}</p>
      <div className="palette">
        {THEME_ORDER.map((t) => <span key={t}><ThemeMark id={t} size={20} />{b.tone === 'informal' ? THEMES[t].informal : THEMES[t].name}</span>)}
      </div>
      <dl className="info">
        <dt>Семейство</dt><dd>«{b.family}»</dd>
        <dt>Вопрос</dt><dd>{b.question}</dd>
      </dl>
      <details className="rules">
        <summary>Как применяем бренд</summary>
        <ul>
          <li>Без отдельного раздела: бренд живёт в чипсе, слое карты, бейдже, блоке «Почему в теме» и пуше «Следить».</li>
          <li>Одна тема — одна пара «цвет + пиктограмма» везде, от подсказки в поиске до пуша.</li>
          <li>Интенсивность растёт с вовлечённостью: предложили тему — тихо, выбрали — в полную силу.</li>
          <li>Каркас остаётся Цианом: синий для действий, тёмно-синий текст, Lato. Цвет темы — только на элементах темы.</li>
          <li>Тон названий тестируем отдельно: нейтральный против неформального (H13).</li>
        </ul>
      </details>

      <h2>Сценарий</h2>
      <div className="scen">{SCEN.map(([id, t]) => <button key={id} onClick={() => d({ type: 'scenario', id })}>{t}</button>)}</div>
      <label className="toggle"><input type="checkbox" checked={s.hints} onChange={(e) => d({ type: 'hints', on: e.target.checked })} /> Подсвечивать точку входа</label>
      <button className="copy" onClick={copy}><Icon name="link" size={16} />{copied ? 'Ссылка скопирована' : 'Ссылка на этот вариант'}</button>
      <p className="note">Данные и объявления условные, фото — иллюстрации-заглушки.</p>
    </aside>
  )
}
