import { expect, it } from 'vitest'
import { loadYmaps } from './ymaps'

it('скрипт не ответил за таймаут → null (покажем SVG-карту)', async () => {
  expect(await loadYmaps(20, () => new Promise(() => {}))).toBeNull()
})

it('скрипт упал → null', async () => {
  expect(await loadYmaps(1000, () => Promise.reject(new Error('blocked')))).toBeNull()
})

it('скрипт загрузился → API карт', async () => {
  const api = { ready: (cb: () => void) => cb() }
  expect(await loadYmaps(1000, () => Promise.resolve(api))).toBe(api)
})
