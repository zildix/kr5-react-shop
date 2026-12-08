# КР №5. SPA интернет-магазина на React

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

Дисциплина «Фронтенд и бэкенд разработка», 3 семестр, 2026/2027 уч. год.

## Студент

**ФИО:** Бушмелев Вениамин Алексеевич
**Группа:** ЭФБО-08-25

## Выбранный вариант

**React** (практические занятия №19–24): React + Vite, React Router, Material UI.

## Ссылки

- Репозиторий: https://github.com/zildix/kr5-react-shop
- Опубликованная версия (GitHub Pages): https://zildix.github.io/kr5-react-shop/

## Описание проекта

Учебное SPA-приложение интернет-магазина **ShopProject**, разработанное в рамках дисциплины «Фронтенд и бэкенд разработка».

Предметная область та же, что в КР №1–4: магазин игровой техники — **консоли, аудио, мониторы и аксессуары** (12 товаров). КР №5 не новый проект, а следующая версия того же магазина:

| КР | Результат |
|----|-----------|
| КР №1 | многостраничный HTML/CSS-сайт |
| КР №2 | версия на CSS-фреймворке |
| КР №3 | адаптивная версия |
| КР №4 | интерактивная версия на JavaScript (`kr4-js-shop`) |
| **КР №5** | **SPA на React** (`kr5-react-shop`) |

Из КР №4 перенесены: массив товаров (теперь `public/products.json`), изображения, поиск/фильтр/сортировка, корзина с промокодами, избранное, тёмная тема, валидация формы. Разница в подходе: в КР №4 интерфейс строился вручную через DOM (`createElement`, `textContent`), а здесь он **описывается компонентами**, а React сам обновляет страницу при изменении состояния.

## Запуск проекта

Нужен **Node.js 20 или новее** (рекомендуется 22 LTS) и npm.

```bash
git clone https://github.com/zildix/kr5-react-shop.git
cd kr5-react-shop
npm install
npm run dev
```

Откроется `http://localhost:5173/`.

| Команда | Что делает |
|---------|------------|
| `npm install` | устанавливает зависимости из `package.json` в `node_modules` |
| `npm run dev` | запускает dev-сервер Vite с горячей перезагрузкой |
| `npm run build` | собирает production-версию в папку `dist` |
| `npm run preview` | запускает собранную версию локально |
| `npm run lint` | проверка кода ESLint |
| `npm test` | юнит-тесты чистых функций (встроенный тест-раннер Node.js) |

## Основные возможности

- каталог товаров с карточками;
- поиск по названию;
- фильтрация по категории и «только в наличии»;
- сортировка по цене, названию, рейтингу;
- пагинация (8 товаров на странице);
- страница товара по параметру маршрута `/catalog/:productId`;
- форма заявки с валидацией;
- маршрутизация (React Router) и страница 404;
- API-слой и mock-данные в `public/products.json` (подготовка к backend API);
- корзина, промокоды, избранное, тёмная тема — с сохранением в `localStorage`.

## Маршруты

| Маршрут | Компонент | Назначение |
|---------|-----------|------------|
| `/` | `HomePage` | главная: категории, популярные товары |
| `/catalog` | `CatalogPage` | каталог: поиск, фильтры, сортировка, пагинация |
| `/catalog?category=audio` | `CatalogPage` | каталог, открытый на категории |
| `/catalog/:productId` | `ProductPage` | подробная страница товара |
| `/order` | `OrderPage` | форма заявки (`/order?product=3` — заявка по товару) |
| `/cart` | `CartPage` | корзина |
| `/favorites` | `FavoritesPage` | избранное (доработка) |
| `*` | `NotFoundPage` | страница 404 |

## Структура проекта

```text
kr5-react-shop/
├── .github/workflows/deploy.yml   — автодеплой на GitHub Pages
├── public/
│   ├── images/                    — фотографии товаров (из КР №4)
│   ├── favicon.svg
│   └── products.json              — mock-данные: 12 товаров
├── src/
│   ├── api/
│   │   ├── apiClient.js           — requestJson, адрес API, задержка mock, ApiError
│   │   ├── productsApi.js         — getProducts(), getProductById()
│   │   └── ordersApi.js           — submitOrder() — имитация отправки заявки
│   ├── components/
│   │   ├── CartItem.jsx           — позиция корзины
│   │   ├── CartSummary.jsx        — итог корзины и промокод
│   │   ├── CatalogControls.jsx    — поиск, категория, сортировка, «в наличии»
│   │   ├── FavoriteButton.jsx     — кнопка «в избранное»
│   │   ├── Footer.jsx
│   │   ├── FormField.jsx          — поле формы (MUI TextField)
│   │   ├── Header.jsx             — шапка, навигация, бейджи, тема, мобильное меню
│   │   ├── LoadError.jsx          — ошибка загрузки + «Попробовать снова»
│   │   ├── PageHeader.jsx         — заголовок страницы
│   │   ├── PriceBlock.jsx         — цена со скидкой
│   │   ├── ProductCard.jsx        — карточка товара
│   │   ├── ProductList.jsx        — сетка карточек
│   │   ├── ProductListSkeleton.jsx — skeleton при загрузке
│   │   └── ScrollToTop.jsx        — прокрутка наверх при смене страницы
│   ├── context/
│   │   ├── contexts.js            — объекты контекстов
│   │   ├── AppProviders.jsx       — все провайдеры вместе
│   │   ├── CartProvider.jsx       — состояние корзины и промокода
│   │   ├── ColorModeProvider.jsx  — светлая/тёмная тема MUI
│   │   ├── FavoritesProvider.jsx  — избранное
│   │   └── NotificationProvider.jsx — всплывающие уведомления (Snackbar)
│   ├── data/
│   │   └── categories.js          — справочник категорий
│   ├── hooks/
│   │   ├── useDocumentTitle.js    — заголовок вкладки
│   │   ├── useLocalStorage.js     — состояние, синхронизированное с localStorage
│   │   ├── useProducts.js         — загрузка списка товаров (loading/error/retry)
│   │   └── useShop.js             — useCart, useFavorites, useColorMode, useNotification
│   ├── pages/
│   │   ├── CartPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── OrderPage.jsx
│   │   └── ProductPage.jsx
│   ├── theme/
│   │   └── muiTheme.js            — тема Material UI (createTheme)
│   ├── utils/
│   │   ├── cartUtils.js           — расчёты корзины, промокоды
│   │   ├── formValidation.js      — validateOrderForm, маска телефона
│   │   ├── productUtils.js        — поиск, фильтр, сортировка, пагинация, цены
│   │   └── storage.js             — безопасная работа с localStorage
│   ├── App.jsx                    — каркас и маршруты
│   ├── App.css
│   ├── index.css
│   └── main.jsx                   — точка входа
├── tests/                         — юнит-тесты (node --test)
├── .env.example                   — пример переменных окружения
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Компоненты

- `App` — собирает каркас: `Header`, `Routes`, `Footer`.
- `Header` — `AppBar` с навигацией через `NavLink` (активный пункт подсвечивается), бейджи корзины и избранного, переключатель темы, на мобильных — меню `Drawer`.
- `CatalogPage` — хранит состояние каталога и вычисляет `visibleProducts`.
- `CatalogControls` — controlled-поля поиска, категории, сортировки; состояния не хранит, всё получает через props.
- `ProductList` — выводит карточки через `map()` с `key={product.id}`.
- `ProductCard` — одна карточка: фото, название-ссылка, описание, рейтинг, цена, скидка, статус, кнопки «Подробнее» и «Добавить», «сердечко».
- `ProductPage` — товар по `useParams()`, загрузка через `getProductById()`, характеристики, похожие товары.
- `OrderPage` + `FormField` — форма заявки.
- `CartPage` + `CartItem` + `CartSummary` — корзина.
- `FavoritesPage`, `HomePage`, `NotFoundPage` — остальные страницы.

## Данные

Основной источник данных — **`public/products.json`** (массив из 12 товаров). Файл `src/data/products.js` из ПР №19–22 удалён после перехода на API-слой (ПР №23), чтобы не было двух источников данных.

```json
{
  "id": 1,
  "title": "Sony PlayStation 5",
  "category": "consoles",
  "price": 54990,
  "discountPercent": 0,
  "rating": 4.9,
  "isAvailable": true,
  "image": "images/ps5.png",
  "description": "...",
  "specs": { "Накопитель": "SSD 1 ТБ", "...": "..." }
}
```

Категории: `consoles`, `audio`, `monitors`, `accessories` (по 3 товара). 2 товара не в наличии — для проверки этого состояния. Подписи категорий — в `src/data/categories.js`.

## Поиск, фильтрация и сортировка

Состояние каталога хранится в `CatalogPage` (подъём состояния):

| Состояние | Где хранится | Назначение |
|-----------|--------------|------------|
| `searchQuery` | `useState` | строка поиска |
| `selectedCategory` | адрес `?category=` (`useSearchParams`) | выбранная категория |
| `sortType` | `useState` | вариант сортировки |
| `onlyAvailable` | `useState` | только в наличии |
| `page` | `useState` | страница пагинации |

`visibleProducts` **не хранится в состоянии** — это производное значение, которое вычисляется при каждом рендере функцией `getPreparedProducts()` из `src/utils/productUtils.js`:

1. `searchProducts` — `trim()` + `toLowerCase()` + `includes()` по названию;
2. `filterProductsByCategory` — `all` или совпадение `product.category`;
3. `filterAvailableProducts` — только `isAvailable`;
4. `sortProducts` — сортирует **копию** массива (`[...products]`); цена сравнивается с учётом скидки.

Затем `paginateProducts()` берёт 8 товаров текущей страницы. При изменении условий страница сбрасывается на первую. Если ничего не найдено — пустое состояние с текстом запроса, кнопкой «Сбросить фильтры» и быстрыми кнопками категорий.

## Форма заявки

`OrderPage`, поля: имя, e-mail, телефон, комментарий, согласие на обработку данных.

- Все поля **controlled**: `value` из объекта `formData`, `onChange` — общий обработчик `handleFieldChange`, который обновляет поле по атрибуту `name` (`{ ...prev, [name]: value }`).
- Валидация — функция `validateOrderForm(formData)` в `src/utils/formValidation.js`; ошибки — **производное значение**, отдельное состояние для них не нужно.
- Ошибки показываются после попытки отправки (`isSubmitted`) или после ухода из поля (`touched`), через `error` + `helperText` у MUI `TextField`.
- `alert()` не используется: сообщения — через `Alert`.
- Черновик сохраняется в `localStorage` (`kr5-react-shop-order-draft`), восстанавливается после перезагрузки, удаляется после отправки и кнопкой «Очистить черновик».

Правила: имя ≥ 2 символов, только буквы/пробел/дефис; e-mail по шаблону `name@domain.zone`; телефон — разрешённые символы и ровно 11 цифр, начинается с 7 или 8 (маска `+7 (999) 123-45-67`); комментарий пустой или 10–500 символов; согласие обязательно.

## API/mock-слой

Компоненты не вызывают `fetch` напрямую — только функции API-слоя:

| Функция | Mock-режим (сейчас) | С backend (`VITE_API_BASE_URL`) |
|---------|---------------------|-------------------------------|
| `getProducts()` | `GET /products.json` | `GET {API}/products` |
| `getProductById(id)` | загружает список и ищет `find()` | `GET {API}/products/:id` (404 → `null`) |
| `submitOrder(order)` | задержка 1 с, возвращает номер `ORD-xxxxxx` | `POST {API}/orders` |

- `requestJson()` проверяет `response.ok`, при ошибке бросает `ApiError` с текстом «Ошибка HTTP: 500», отдельно обрабатывает недоступность сети и битый JSON.
- `normalizeProduct()` приводит данные к единому формату — если backend вернёт другой формат, правится только API-слой.
- Загрузка выполняется в `useEffect` с состояниями `isLoading` / `error`, кнопкой повторной загрузки (`reloadKey`) и отменой запроса через `AbortController` (`AbortError` не показывается как ошибка).

Переход на настоящий backend: создать `.env.local` по образцу `.env.example` и указать `VITE_API_BASE_URL=http://localhost:3000/api`. Код компонентов менять не нужно.

## Material UI

Подключены `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`. Тема — `src/theme/muiTheme.js` (`createTheme`), подключается через `ThemeProvider` + `CssBaseline` (в `ColorModeProvider`).

Использованы: `AppBar`, `Toolbar`, `Container`, `Box`, `Stack`, `Paper`, `Card`, `CardMedia`, `CardContent`, `CardActions`, `CardActionArea`, `Typography`, `Button`, `IconButton`, `Chip`, `Badge`, `TextField`, `Select`, `MenuItem`, `FormControl`, `InputLabel`, `Switch`, `Checkbox`, `FormControlLabel`, `Alert`, `Snackbar`, `CircularProgress`, `Skeleton`, `Pagination`, `Rating`, `Breadcrumbs`, `Table`, `Drawer`, `List`, `Tooltip`.

## Самостоятельные доработки

1. **Полноценная корзина** (`CartProvider`, `CartPage`): добавление из каталога и со страницы товара, изменение количества 1–10, удаление, очистка, пустое состояние, бейдж в шапке. Корзина хранит только `{ productId, quantity }` — цены всегда берутся из актуальных данных.
2. **Расчёт суммы** (`cartUtils.js`, `reduce`): сумма без скидок, скидка на товары, промокод, итог.
3. **Промокоды** `SALE10` (−10%), `STUDENT15` (−15%), `GAME5` (−5%), регистр и пробелы не важны, промокод можно убрать.
4. **localStorage** (`useLocalStorage`): корзина, промокод, избранное, тема, черновик формы. Данные при чтении проверяются, повреждённый JSON удаляется; синхронизация между вкладками через событие `storage`.
5. **Избранное**: «сердечко» на карточке (`aria-pressed`), страница `/favorites`, бейдж.
6. **Пагинация** каталога (MUI `Pagination`), 8 товаров на страницу.
7. **Категория в адресе**: `/catalog?category=audio` — ссылки с главной, «хлебные крошки», можно поделиться ссылкой.
8. **Улучшенная форма**: расширенная валидация, маска телефона, ошибки после ухода из поля, фокус на первое ошибочное поле, счётчик символов, **имитация отправки** через `ordersApi.submitOrder` (состояние «Отправляем…», блокировка повторной отправки, номер заявки), состав корзины в заявке, очистка корзины после отправки, заявка по товару `/order?product=3`.
9. **API-слой**: переключение mock ↔ backend через переменную окружения, нормализация данных, `ApiError`, обработка сети/HTTP/битого JSON, отмена запросов, некорректный id (`/catalog/abc`) → «Товар не найден».
10. **Skeleton / loader**: skeleton карточек в каталоге, на главной, на странице товара; `CircularProgress` на кнопке отправки.
11. **Material UI** — единый стиль, **тёмная тема** (сохраняется, учитывает системную настройку), **адаптивность**: мобильное меню `Drawer`, сетки перестраиваются.
12. **Страница товара**: характеристики (`specs`), похожие товары, «хлебные крошки», старая цена и скидка, «Добавить ещё».
13. **Уведомления** `Snackbar` вместо `alert()`, заголовок вкладки для каждой страницы, прокрутка наверх при переходе.
14. **Юнит-тесты** (`npm test`, 18 тестов) для поиска, фильтров, сортировки, пагинации, корзины, промокодов и валидации.
15. **Деплой**: GitHub Actions собирает проект и публикует на GitHub Pages (`base` и `basename` учитывают подпапку, `404.html` для прямых ссылок на маршруты).

### Исправленные недочёты из методических примеров

- Черновик формы читается **ленивой инициализацией** `useState(loadDraft)`, а не в `useEffect([])`: в `StrictMode` эффекты запускаются дважды, и эффект сохранения успевал перезаписать черновик пустой формой.
- Сообщение формы хранится как объект `{ severity, text }`: в примере успешное сообщение после очистки формы показывалось как `warning` (тип вычислялся по `isFormValid`).
- В шапке активная ссылка выделяется через класс `active`, который ставит `NavLink`, а не через функцию в `variant` у `Button` (MUI ожидает там строку).
- В `finally` индикатор загрузки не выключается для отменённого запроса.

### Как проверить доработки

1. `/catalog`: ввести «xbox» → 1 товар; «zzzz» → пустое состояние → «Сбросить фильтры».
2. Выбрать категорию → адрес меняется на `?category=...`; нажать «Каталог» в меню → фильтр сбрасывается.
3. Переключить страницы пагинации; включить «Только в наличии» → 10 товаров.
4. Добавить товары → бейдж в шапке, уведомление; перезагрузить страницу → корзина сохранилась.
5. `/cart`: изменить количество, ввести `sale10` → пересчёт; ввести `abc` → ошибка промокода.
6. `/order`: отправить пустую форму → ошибки у полей, фокус на «Имя»; ввести телефон `89991234567` → маска; обновить страницу → черновик на месте; отправить корректно → «Заявка ORD-… принята», корзина очищена.
7. `/catalog/1`, `/catalog/999`, `/catalog/abc`, `/unknown-page`.
8. DevTools → Network → правый клик по `products.json` → *Block request URL* → обновить каталог → ошибка и «Попробовать снова».
9. DevTools → Application → Local Storage: ключи `kr5-react-shop-*`.
10. Переключить тему (иконка луны/солнца) → перезагрузить страницу.
11. DevTools → режим устройства 375px → меню-«гамбургер».
12. `npm test` → все тесты зелёные.

## Публикация

GitHub → Settings → Pages → Source: **GitHub Actions**. После `git push` в `main` workflow `.github/workflows/deploy.yml` соберёт проект (`--base=/kr5-react-shop/`) и опубликует его.

## История выполнения практических работ

- **ПР №19** (`feature/react-start`): проект на Vite, компоненты `Header`, `ProductCard`, `ProductList`, данные `src/data/products.js`, `map()` + `key`.
- **ПР №20** (`feature/react-catalog-state`): `useState`, `CatalogPage`, `CatalogControls`, `productUtils.js`, поиск/фильтр/сортировка, пустое состояние, счётчик добавлений.
- **ПР №21** (`feature/react-effects-form`): `useEffect`, `OrderPage`, `FormField`, `formValidation.js`, черновик и счётчик в `localStorage`.
- **ПР №22** (`feature/react-router`): React Router, страницы `HomePage`, `ProductPage`, `CartPage`, `NotFoundPage`, `NavLink`, `useParams`.
- **ПР №23** (`feature/react-api-layer`): `public/products.json`, `productsApi.js`, `loading`/`error`, повторная загрузка, `AbortController`.
- **ПР №24** (`feature/material-ui`): Material UI, тема, `TextField`/`Alert`/`Card`/`Chip`.
- **КР №5** (`feature/kr5-extras`): самостоятельные доработки (см. выше), README.

## Используемые технологии

React 19, Vite 6, React Router 7, Material UI 7 (+ Emotion, иконки), JavaScript (ES2022), CSS, ESLint, Node.js test runner, Git/GitHub, GitHub Actions/Pages.
