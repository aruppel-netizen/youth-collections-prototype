/** Панель модератора: концепты, бренд-направления, сценарии старта. */
import { useState } from 'react'
import { CONCEPTS, CONCEPT_ORDER, EXTRA_ORDER, NORTH_STAR, type ConceptId } from '../concepts/registry'
import { BRANDS, BRAND_ORDER, themeName } from '../brand/brands'
import { TONES, TONE_NAME, VOLUMES, VOLUME_NAME } from '../brand/look'
import { THEMES, THEME_ORDER } from '../data/themes'
import { useStore } from '../state/store'
import { VHEADS, VHEAD_NAME } from '../state/url'
import { Icon } from '../components/Icon'
import { ThemeMark } from '../components/ThemeUI'

const SCEN = [['search', 'Начать с поиска'], ['broad', 'Широкая выдача'], ['empty', 'Пустая выдача'], ['map', 'Карта'], ['filters', 'Фильтры'], ['reset', 'Сбросить всё']] as const

function VarBtn({ id }: { id: ConceptId }) {
  const { s, d } = useStore()
  const v = CONCEPTS[id]
  return (
    <button className="var" aria-pressed={s.concept === id} onClick={() => d({ type: 'concept', id })}>
      <span className="k">{v.key}</span><span><strong>{v.name}</strong><span>{v.desc}</span></span>
    </button>
  )
}

export function ControlPanel() {
  const { s, d, tone } = useStore()
  const c = CONCEPTS[s.concept]
  const b = BRANDS[s.brand]
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* буфер недоступен */ }
  }

  return (
    <aside className="panel" aria-label="Концепты и бренд">
      <h1>Тематические подборки: концепты</h1>
      <p className="sub">Сборка для продуктового ревью и ком-дизайнеров. Аренда надолго, Москва, 18–35.</p>
      <div className="path"><b>Подборки — слой поверх поиска:</b> тема поднимает подходящее выше и ничего не скрывает, доказательство — в карточке</div>

      <h2>Точка входа</h2>
      <div className="vars">{CONCEPT_ORDER.map((id) => <VarBtn key={id} id={id} />)}</div>
      <h2>Ещё варианты вставки</h2>
      <div className="vars">{EXTRA_ORDER.map((id) => <VarBtn key={id} id={id} />)}</div>
      <div className="review">
        {c.id === 'I2' && (
          <div className="sigdemo">
            <p>Вставка появляется только по сигналу: сохраните сердечком 2 объявления у парка (1-е и 3-е) — или нажмите кнопку.</p>
            <button type="button" onClick={() => {
              for (const id of [1, 3]) if (!s.saved.includes(id)) d({ type: 'save', id })
              d({ type: 'nav', screen: 'results' })
              setTimeout(() => document.querySelector('.tsig')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120)
            }}>Сымитировать сигнал</button>
          </div>
        )}
        {(c.id === 'A' || c.id === 'A2' || c.id === 'K') && (
          <div className="pseg" role="group" aria-label="Шапка подборки"><span>Шапка подборки</span>
            {VHEADS.map((v) => <button key={v} aria-pressed={s.vhead === v} onClick={() => d({ type: 'vhead', id: v })}>{VHEAD_NAME[v]}</button>)}
          </div>
        )}
        {c.flow && <ol className="flow">{c.flow.map((x) => <li key={x}>{x}</li>)}</ol>}
        <p className="ns"><b>Северная звезда</b>{NORTH_STAR}</p>
        <dl className="info">
          <dt>Верим</dt><dd>{c.believe}</dd>
          <dt>Бьём</dt><dd><b>{c.hit}</b></dd>
          <dt>Сигналы</dt><dd><ul>{c.leading.map((x) => <li key={x}>{x}</li>)}</ul></dd>
          <dt>Не ломаем</dt><dd><ul>{c.guard.map((x) => <li key={x}>{x}</li>)}</ul></dd>
        </dl>
      </div>

      <h2>Бренд</h2>
      <div className="brands">
        {BRAND_ORDER.map((id) => (
          <button key={id} className="brandbtn" aria-pressed={s.brand === id} onClick={() => d({ type: 'brand', id })}>{BRANDS[id].name}</button>
        ))}
      </div>
      <p className="bdesc">{b.desc}</p>
      <div className="pseg" role="group" aria-label="Громкость бренда"><span>Громкость</span>
        {VOLUMES.map((v) => <button key={v} aria-pressed={s.volume === v} onClick={() => d({ type: 'volume', id: v })}>{VOLUME_NAME[v]}</button>)}
      </div>
      <div className="pseg" role="group" aria-label="Тон названий"><span>Тон</span>
        {TONES.map((v) => <button key={v} aria-pressed={s.tone === v} onClick={() => d({ type: 'tone', id: v })}>{TONE_NAME[v]}</button>)}
      </div>
      <div className="palette">
        {THEME_ORDER.map((t) => <span key={t}><ThemeMark id={t} size={20} />{themeName(THEMES[t], tone)}</span>)}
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
          <li>Каркас остаётся Цианом: синий для действий, тёмно-синий текст, SF Pro, как в приложении. Цвет темы — только на элементах темы.</li>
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
