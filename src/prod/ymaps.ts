/** Загрузка Яндекс Карт 2.1 (как в «Слоях карты»). null — не загрузились: экран карты покажет SVG-фолбэк. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type YApi = any

const SRC = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU'

function injectScript(): Promise<YApi> {
  return new Promise((resolve, reject) => {
    const w = window as unknown as { ymaps?: YApi }
    if (w.ymaps) return resolve(w.ymaps)
    // Скрипт уже вставлен (перезагрузка модуля в dev) — ждём его, а не вставляем второй
    const prev = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`)
    const el = prev ?? document.createElement('script')
    if (prev) {
      el.addEventListener('load', () => (w.ymaps ? resolve(w.ymaps) : reject(new Error('ymaps missing'))))
      el.addEventListener('error', () => reject(new Error('ymaps blocked')))
      return
    }
    el.src = SRC
    el.async = true
    el.onload = () => (w.ymaps ? resolve(w.ymaps) : reject(new Error('ymaps missing')))
    el.onerror = () => reject(new Error('ymaps blocked'))
    document.head.appendChild(el)
  })
}

/**
 * Загрузчик с кэшем только удачного результата: если первая загрузка не уложилась в таймаут,
 * следующий заход на карту попробует снова и получит API, когда скрипт догрузится.
 */
export function makeLoader(inject: () => Promise<YApi>) {
  let ok: YApi | null = null
  return (timeoutMs = 6000): Promise<YApi | null> => {
    if (ok) return Promise.resolve(ok)
    return new Promise<YApi | null>((resolve) => {
      const t = setTimeout(() => resolve(null), timeoutMs)
      inject()
        .then((api) => api.ready(() => { ok = api; clearTimeout(t); resolve(api) }))
        .catch(() => { clearTimeout(t); resolve(null) })
    })
  }
}

const defaultLoad = makeLoader(injectScript)

export function loadYmaps(timeoutMs = 6000, inject?: () => Promise<YApi>): Promise<YApi | null> {
  return inject ? makeLoader(inject)(timeoutMs) : defaultLoad(timeoutMs)
}
