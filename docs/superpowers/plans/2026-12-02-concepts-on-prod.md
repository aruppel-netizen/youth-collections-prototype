# Концепты подборок на прод-экранах — план реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Пересобрать прототип тематических подборок на экранах, неотличимых от прода, с карточкой ревью «Верим / Бьём / Сигналы / Не ломаем» и переключателем громкости бренда.

**Architecture:** Текущий React-прототип (один reducer в `src/state/store.tsx`, экраны в `src/screens/`) остаётся каркасом. Прод-вид — новые компоненты в `src/prod/`, перенесённые из `sovmestnye-poiski-concepts` (сниппет, шапка поиска, таб-бар, фото, иконки). Бренд считается чистой функцией `look(style, volume)` в `src/brand/look.ts`; все брендовые элементы читают из неё. Карта — Яндекс Карты 2.1 (как в `cian-map-layers`) с фолбэком на текущую SVG-карту.

**Tech Stack:** Vite 8, React 19, TypeScript 7, Vitest (новый, только для `look.ts` и URL), Яндекс Карты JS API 2.1.

**Spec:** `docs/superpowers/specs/2026-12-02-concepts-on-prod-design.md`

## Global Constraints

- Правила продукта и бренда из `CLAUDE.md` не меняются: без отдельного пути, мягкое ранжирование, тема по сигналу, доказательство обязательно, главное действие «Написать», бренд только в элементах пути.
- Синий `--c-primary` (#0468FF) — только действия; цвет темы — только элементы темы (`THEMES[id].color/icon`).
- Город — Москва, данные из `src/data/listings.ts`. Петербургские данные доноров не используем.
- Мобильный фрейм 375×812.
- Деплой: `npm run build`, затем содержимое `dist` + `.nojekyll` пушится в ветку `gh-pages` (`https://github.com/aruppel-netizen/youth-collections-prototype.git`). `.github/workflows/deploy.yml` не коммитим.
- Параметры ссылки: `c` (all|A|B|C|D), `b` (base|sticker|stories), `v` (quiet|mid|loud, по умолчанию mid), `t` (auto|neutral|informal, по умолчанию auto), `hints=0`.
- Тексты интерфейса — на русском. Коммиты маленькие, в конце `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. Яндекс Карты не загрузились (нет сети, блокировщик) — экран карты показывает SVG-карту, а не пустой фон. Тест: Task 4, шаг 4.
2. Неизвестные значения в ссылке (`v=xxx`, `t=foo`, `c=Z`) — берутся значения по умолчанию, прототип не падает. Тест: Task 1, `parseParams`.
3. У объявления нет доказательства для активной темы — бейдж не рисуется пустым. Тест: Task 3, шаг 5.
4. Длинные неформальные названия («Заезжай с чемоданом») в чипсах на 375 px — ряд скроллится по горизонтали, текст не переносится и не обрезается внутри чипса. Тест: Task 3, шаг 5.
5. Переключение концепта сбрасывает экран и темы, но сохраняет громкость и тон. Тест: Task 1, `reducer`.

---

### Task 1: Оси бренда (громкость, тон) и карточка ревью

**Files:**
- Create: `src/brand/look.ts`, `src/brand/look.test.ts`, `src/state/url.ts`, `src/state/url.test.ts`
- Modify: `src/state/store.tsx` (State, Action, `fresh`, `fromUrl`, URL-синхронизация, `useStore` отдаёт `look` и `tone`), `src/brand/brands.ts` (`themeName` принимает тон), `src/concepts/registry.ts` (новые поля), `src/panel/ControlPanel.tsx`, `src/styles/app.css` (панель), `package.json` (vitest, скрипт `test`)

**Interfaces:**
- Produces:
  - `type Volume = 'quiet' | 'mid' | 'loud'`
  - `type ToneMode = 'auto' | 'neutral' | 'informal'`
  - `interface Look { chipFill: 'none' | 'tint' | 'solid'; badgeFill: 'none' | 'tint' | 'solid'; headerBg: 'none' | 'tint' | 'pattern'; cover: 'none' | 'muted' | 'full'; motion: boolean; storySize: number }`
  - `look(style: BrandId, volume: Volume): Look`
  - `resolveTone(mode: ToneMode, brand: Brand): 'neutral' | 'informal'`
  - `themeName(t: Theme, tone: 'neutral' | 'informal'): string` (сигнатура меняется — поправить все вызовы)
  - `parseParams(search: string): { concept: ConceptId; brand: BrandId; volume: Volume; tone: ToneMode; hints: boolean }`
  - State получает `volume: Volume` и `tone: ToneMode`; Action — `{ type: 'volume'; id: Volume }`, `{ type: 'tone'; id: ToneMode }`
  - `useStore()` дополнительно возвращает `look: Look` и `tone: 'neutral' | 'informal'`
  - `Concept` получает поля `believe: string; hit: string; leading: string[]; guard: string[]` (старые `hypothesis/signal/check` удалить)

- [ ] **Step 1: Поставить vitest и написать падающие тесты**

`npm i -D vitest`, скрипт `"test": "vitest run"`.

`src/brand/look.test.ts`:
```ts
expect(look('base', 'quiet')).toMatchObject({ chipFill: 'none', badgeFill: 'none', headerBg: 'none', cover: 'none', motion: false })
expect(look('sticker', 'quiet').chipFill).toBe('none')          // громкость главнее стиля
expect(look('sticker', 'loud')).toMatchObject({ chipFill: 'solid', badgeFill: 'solid', motion: true })
expect(look('base', 'loud')).toMatchObject({ chipFill: 'tint', headerBg: 'pattern', cover: 'full' })
expect(look('base', 'mid')).toMatchObject({ chipFill: 'tint', badgeFill: 'tint', headerBg: 'tint', motion: false })
expect(look('stories', 'quiet')).toMatchObject({ cover: 'muted', storySize: 44 })
expect(look('stories', 'loud')).toMatchObject({ cover: 'full', storySize: 64 })
expect(resolveTone('auto', BRANDS.sticker)).toBe('informal')
expect(resolveTone('neutral', BRANDS.sticker)).toBe('neutral')
expect(resolveTone('auto', BRANDS.base)).toBe('neutral')
```

`src/state/url.test.ts`:
```ts
expect(parseParams('?c=B&b=sticker&v=loud&t=neutral')).toEqual({ concept: 'B', brand: 'sticker', volume: 'loud', tone: 'neutral', hints: true })
expect(parseParams('?c=Z&b=x&v=xxx&t=foo&hints=0')).toEqual({ concept: 'all', brand: 'base', volume: 'mid', tone: 'auto', hints: false })
expect(parseParams('')).toEqual({ concept: 'all', brand: 'base', volume: 'mid', tone: 'auto', hints: true })
```

В `look.test.ts` добавить тест reducer (экспортировать `reducer` из `store.tsx`): после `{type:'volume',id:'loud'}`, `{type:'tone',id:'neutral'}`, `{type:'toggleTheme',id:'park'}`, `{type:'concept',id:'C'}` — `volume === 'loud'`, `tone === 'neutral'`, `themes` пустой, `screen === 'map'`.

- [ ] **Step 2: Убедиться, что тесты падают** — `npm test`, ожидается FAIL «Cannot find module './look'».

- [ ] **Step 3: Реализовать `look`, `resolveTone`, `parseParams`, поля State/Action, синхронизацию `v` и `t` в URL**

Таблица `look` (stories всегда форма-кружок; storySize: quiet 44, mid 54, loud 64):

| | quiet | mid | loud |
|---|---|---|---|
| chipFill | none | tint | sticker → solid, иначе tint |
| badgeFill | none | tint | sticker → solid, иначе tint |
| headerBg | none | tint | pattern |
| cover | stories → muted, иначе none | stories → full, иначе none | full |
| motion | false | false | true |

- [ ] **Step 4: Тесты проходят** — `npm test`, ожидается PASS.

- [ ] **Step 5: Тексты ревью в `registry.ts` и панель**

Поля `believe / hit / leading / guard` для A, B, C, D, all — дословно из таблицы «Концепты: верим / бьём / не ломаем» в спеке. В панели блок `dl.info` заменить на четыре строки: «Верим», «Бьём», «Сигналы» (список), «Не ломаем» (список); над карточкой — строка «Северная звезда: конверсия в «Написать» у сессий с темой против сессий без темы». Под стилями бренда — сегмент «Громкость: Тихо / Средне / Громко» и сегмент «Тон: Как в стиле / Нейтральный / Неформальный». Подзаголовок панели: «Сборка для продуктового ревью и ком-дизайнеров. Аренда надолго, Москва, 18–35.»

- [ ] **Step 6: Проверка** — `npm run build` без ошибок; в превью `?c=B&v=loud&t=neutral` панель показывает «Громко» и «Нейтральный» выбранными, карточка концепта B — четыре строки.

- [ ] **Step 7: Коммит** — `git add -A src package.json package-lock.json docs && git commit -m "Оси бренда (громкость, тон) и карточка ревью концептов"` (в этот же коммит идут спека и план).

---

### Task 2: Прод-оболочка — фото, иконки, шапка, сниппет, таб-бар

**Files:**
- Create: `src/prod/ProdSnippet.tsx`, `src/prod/ProdHeader.tsx`, `src/prod/ProdTabBar.tsx`, `src/prod/prod.css`, `public/photos/*.jpg`, `public/rent/*.svg`
- Modify: `src/data/listings.ts` (поле `photo: string` у каждого `Listing`), `src/components/Chrome.tsx` (`TabBar` → реэкспорт `ProdTabBar`)
- Источник: `~/ai-prototypes/sovmestnye-poiski-concepts/src/screens/_shared/rentResultCard.tsx`, `rentUi.tsx`, `src/ui/TabBar.tsx`, `src/rent.css`, `public/photos/`, `public/rent/`

**Interfaces:**
- Consumes: `Listing` из `src/data/listings.ts`
- Produces:
  - `ProdSnippet({ l, badges?, top?, onOpen }: { l: Listing; badges?: ReactNode; top?: ReactNode; onOpen: () => void })` — фото с пагинатором и сердцем, цена «N ₽/мес.», параметры, адрес, метро с минутами, кнопки «Позвонить» (вторичная) и «Написать» (основная синяя). `badges` — под метро, `top` — над фото (шапка темы не сюда).
  - `ProdHeader({ title, onSearch, onFilters, filtersHint }: { title: string; onSearch: () => void; onFilters: () => void; filtersHint?: string })` — полупрозрачная шапка: поле «Что ищете?»/заголовок запроса, кнопка фильтров с точкой, ряд чипсов параметров.
  - `ProdTabBar()` — пять вкладок как у донора, активна «Поиск».

- [ ] **Step 1: Скопировать ассеты** — фото из донора в `public/photos/` (11 шт.), иконки карточки в `public/rent/`; присвоить `photo: './photos/<имя>.jpg'` каждому из объявлений в `listings.ts` (разные фото, порядок любой).
- [ ] **Step 2: Перенести компоненты** — визуально 1:1 с донором (`RentResultCard`, `RentSearchHeader`, `TabBar`), стили — из `rent.css` в `prod.css` с префиксом `.prod-`. Шрифт — Lato (как в `tokens.css`), не Inter.
- [ ] **Step 3: Проверка** — `npm run build`; временно отрендерить `ProdSnippet` первого объявления на выдаче, скриншот в превью рядом со скриншотом `https://aruppel-netizen.github.io/sovmestnye-poiski-prototype/` — сниппеты совпадают по сетке, размерам шрифтов и кнопкам.
- [ ] **Step 4: Коммит** — `"Прод-оболочка: сниппет, шапка, таб-бар и фото из «Совместных поисков»"`.

---

### Task 3: Выдача (концепт B) на прод-оболочке с громкостью бренда

**Files:**
- Modify: `src/screens/ResultsScreen.tsx`, `src/components/ThemeUI.tsx` (`ThemeChip`, `ProofBadge`, новая `ThemeHeader`), `src/components/Art.tsx` (`ThemeCover` принимает `muted?: boolean`), `src/styles/app.css` (раздел «темы»)

**Interfaces:**
- Consumes: `useStore().look`, `useStore().tone`, `ProdSnippet`, `ProdHeader`, `ProdTabBar`, `themeName(t, tone)`
- Produces:
  - `ThemeChip` — как сейчас по пропсам; вид = стиль (форма) × `look.chipFill` (none: белый, цвет только в пиктограмме; tint: фон `color` 14%; solid: фон `color`, белый текст). При `look.motion` — короткая анимация «pop» на выбор.
  - `ProofBadge({ id, proof })` — вид по `look.badgeFill`; возвращает `null`, если `proof` нет.
  - `ThemeHeader({ ids, followed, onFollow })` — «Подходят под …» + «Следить»; фон по `look.headerBg` (pattern — повтор пиктограммы темы на тинте), при `look.cover !== 'none'` — обложка `ThemeCover` слева.

- [ ] **Step 1: Выдача на прод-оболочке** — `ProdHeader` + список `ProdSnippet`; логика тем, мягкого ранжирования, разделителя «Остальные N по запросу», пустой выдачи и «Похожее по вайбу» — без изменений по смыслу.
- [ ] **Step 2: Бейджи на сниппете** — в `badges` идут `ProofBadge` активных тем, у которых у объявления есть доказательство.
- [ ] **Step 3: Чипсы и шапка темы по `look`** — правило интенсивности: пока тема не выбрана, чипсы на один уровень тише текущего `look` (loud → как mid, mid → как quiet); выбранный чипс и шапка — в полную силу.
- [ ] **Step 4: Кнопка «Карта» и превью пуша** — плавающая «Карта», как в проде, ведёт на карту. `Toast` после «Следить» выглядит как пуш iOS: иконка Циана, заголовок «Новое в «<тема>»», `ThemeMark` справа; при `look.cover === 'full'` — миниатюра обложки темы.
- [ ] **Step 5: Проверка в превью (375×812)**
  - `?c=B&b=base&v=quiet` → «Широкая выдача» → чипсы белые, цвет только в пиктограммах; выбрать «Рядом парк» → шапка без фона, бейджи без заливки.
  - `?c=B&b=sticker&v=loud` → выбранный чипс залит цветом темы, бейджи — стикеры, шапка с паттерном.
  - `?c=B&b=stories&v=quiet` → кружки 44 px с приглушёнными обложками.
  - Выбрать «Всё уже есть»: у объявлений без этой темы бейджа нет (нет пустых плашек). (Review Focus 3)
  - `t=informal`, ширина 375: ряд чипсов скроллится по горизонтали, «Заезжай с чемоданом» в одну строку. (Review Focus 4)
  - Синий только на «Написать», «Следить» и кнопках действий; цвет темы — только на элементах темы.
- [ ] **Step 6: Коммит** — `"B: выдача на прод-оболочке, чипсы, шапка и бейджи по громкости бренда"`.
- [ ] **Step 7: Промежуточная публикация** — сборка и пуш в `gh-pages` (см. Task 8, шаг 1), чтобы выдача была доступна к сессии с ком-дизайнерами.

---

### Task 4: Карта (концепт C) на Яндекс Картах

**Files:**
- Create: `src/prod/YMap.tsx`, `src/prod/ymaps.ts`
- Modify: `src/data/listings.ts` (поля `lat: number; lng: number`), `src/data/themes.ts` (зоны слоёв `LAYER_GEO: Partial<Record<ThemeId, { polygons?: [number, number][][]; line?: [number, number][]; points?: [number, number][] }>>`), `src/screens/MapScreen.tsx`, `src/components/MapView.tsx` (остаётся как фолбэк), `index.html` (не трогаем — скрипт грузится из `ymaps.ts`)
- Источник вида: `~/ai-prototypes/cian-map-layers/layers.js`, `layers.css` (пины-цены, шторка слоёв, легенда)

**Interfaces:**
- Consumes: `useStore()` (layers, active, score, pin), `look`, `THEMES`, `LISTINGS`
- Produces:
  - `loadYmaps(timeoutMs = 6000): Promise<typeof ymaps | null>` — грузит `https://api-maps.yandex.ru/2.1/?lang=ru_RU`, `null` при ошибке или таймауте.
  - `YMap()` — центр Савёловская (55.7937, 37.5874), зум 14; пины-цены (белые; при активной теме подходящие — синие, остальные — серые точки); слои из `LAYER_GEO` цветом темы; прозрачность заливки слоя по `look` (quiet 0.25, mid 0.4, loud 0.55).

- [ ] **Step 1: Координаты** — `lat/lng` для всех объявлений вокруг Савёловской и Дмитровской в соответствии с их адресами; зоны: парк «Дубки», Савёловский сквер, Останкинская дубрава (полигоны), Бутырский пруд (полигон), точки кафе (Хлебозавод №9 и рядом), магазинов, вузов (Станкин, РГГУ/МИИТ).
- [ ] **Step 2: `loadYmaps` и `YMap`** — вид пинов, шторки слоёв и легенды как в `cian-map-layers`.
- [ ] **Step 3: `MapScreen`** — `YMap`, если `loadYmaps` вернул карту; иначе `MapView`. Кнопка «Вайб района», шторка слоёв, мини-карточка по тапу на пин (фото из `photo`, бейджи `ProofBadge`) — по смыслу как сейчас.
- [ ] **Step 4: Проверка**
  - `?c=C&v=mid` → карта Яндекса, пины-цены; «Вайб района» → включить «Парки и скверы» → зелёные зоны, подходящие пины синие, остальные серые; тап по пину → мини-карточка с бейджем «Парк «Дубки» — 9 мин пешком».
  - Заблокировать запрос к `api-maps.yandex.ru` (в превью: `javascript_tool` подменяет `loadYmaps`, или офлайн) и перезагрузить → видна SVG-карта, слои работают. (Review Focus 1)
- [ ] **Step 5: Коммит и публикация** — `"C: карта на Яндекс Картах, слои «Вайб района» по громкости бренда"`, затем пуш в `gh-pages`.

---

### Task 5: Поиск с подсказками (концепт A)

**Files:**
- Modify: `src/screens/SearchScreen.tsx`, `src/prod/prod.css`

**Interfaces:**
- Consumes: `ProdHeader` стили, `ThemeMark`, `look`, `tone`, `FREE_TEXT`, `PLACES`

- [ ] **Step 1: Экран поиска в прод-виде** — поле с крестиком, «Недавние» с иконкой часов, подсказки мест с иконкой метро/района, как в поиске Циана.
- [ ] **Step 2: Тематические подсказки** — под подсказкой места: «Савёловская · Рядом парк» с `ThemeMark`; вид по `look.chipFill` (none — пиктограмма серая, tint — пиктограмма в цветном кружке, solid — цветная плашка «тема»). Образный запрос («у парка») → тема первой строкой.
- [ ] **Step 3: Проверка** — `?c=A` → ввести «Савё» → под местом 2–3 темы; выбрать «Рядом парк» → выдача с выбранной темой; ввести «у воды» → первая строка «У воды». На трёх громкостях вид подсказки разный.
- [ ] **Step 4: Коммит** — `"A: поиск с тематическими подсказками в прод-виде"`.

---

### Task 6: Фильтры (концепт D)

**Files:**
- Modify: `src/screens/FiltersScreen.tsx`, `src/prod/prod.css`

**Interfaces:**
- Consumes: `ThemeChip`, `look`, `THEMES`, actions `toggleFilterTheme`, `applyFilters`, `resetFilters`

- [ ] **Step 1: Экран фильтров по DS Циана** — шапка «Фильтры» с «Сбросить», секции: Тип сделки (сегмент), Комнатность (чипсы), Цена (два поля), Метро/район, Срок аренды; липкая кнопка «Показать N объявлений».
- [ ] **Step 2: Секция «Образ жизни»** — после «Цены», с подписью «Поднимем подходящее выше, остальное не скроем»; чипсы `ThemeChip`; счётчик в кнопке растёт, а не падает при выборе темы (мягкое ранжирование: N = все по запросу).
- [ ] **Step 3: Проверка** — `?c=D` → «Фильтры» → секция видна без скролла на 812 px; выбрать две темы → «Показать» → выдача с шапкой двух тем. На громкостях чипсы меняют вид.
- [ ] **Step 4: Коммит** — `"D: фильтры по DS Циана с секцией «Образ жизни»"`.

---

### Task 7: Карточка объявления

**Files:**
- Modify: `src/screens/CardScreen.tsx`, `src/prod/prod.css`

**Interfaces:**
- Consumes: `photo`, `ProofBadge`, `ThemeCover`, `look`, `tone`

- [ ] **Step 1: Прод-карточка** — галерея фото со счётчиком, назад/сердце/поделиться, цена, параметры, адрес и метро, описание; липкая нижняя панель: «Написать» основная, «Позвонить» вторичная.
- [ ] **Step 2: Блок «Почему в теме»** — под ценой и параметрами, по одной строке на активную тему с доказательством; оформление по `look` (quiet — список с пиктограммами; mid — тонированная карточка; loud — карточка с обложкой темы).
- [ ] **Step 3: Проверка** — `?c=all` → выбрать тему → открыть объявление → блок «Почему в теме» есть; открыть без темы → блока нет.
- [ ] **Step 4: Коммит** — `"Карточка объявления в прод-виде с блоком «Почему в теме»"`.

---

### Task 8: Финальная публикация и сверка

**Files:**
- Modify: `CLAUDE.md` (раздел «Ссылка на конкретный вариант»: параметры `v` и `t`; раздел «Устройство»: `src/prod/`, `src/brand/look.ts`), `README.md` (ссылка на GitHub Pages)

- [ ] **Step 1: Публикация** — `npm test && npm run build`, затем `dist` + `.nojekyll` во временную папку, `git init -b gh-pages`, коммит, `git push -f <repo> gh-pages`.
- [ ] **Step 2: Сверка на живой ссылке** — пройти `?c=all` по пути поиск → тема → карта → карточка на трёх громкостях; консоль без ошибок.
- [ ] **Step 3: Коммит** — `"Документация: громкость, тон, прод-оболочка"`; `git push origin main`.
