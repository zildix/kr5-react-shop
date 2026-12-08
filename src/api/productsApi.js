// API-слой товаров (ПР №23).
// Компоненты вызывают только getProducts() и getProductById() и не знают,
// откуда берутся данные: из public/products.json (mock) или из backend API.
// Чтобы перейти на backend, достаточно задать VITE_API_BASE_URL — код страниц не меняется.

import {
  API_BASE_URL,
  ApiError,
  IS_MOCK_API,
  getPublicUrl,
  mockDelay,
  requestJson
} from './apiClient.js';

// Mock: файл из public доступен от корня приложения -> /products.json
const PRODUCTS_URL = IS_MOCK_API ? getPublicUrl('products.json') : `${API_BASE_URL}/products`;

// Приводим данные к единому виду и проверяем обязательные поля.
// Если backend вернёт другой формат, исправлять придётся только эту функцию.
function normalizeProduct(raw) {
  const product = {
    id: Number(raw.id),
    title: String(raw.title ?? ''),
    category: String(raw.category ?? ''),
    price: Number(raw.price),
    discountPercent: Number(raw.discountPercent) || 0,
    rating: Number(raw.rating) || 0,
    isAvailable: Boolean(raw.isAvailable),
    image: raw.image ? getImageUrl(raw.image) : '',
    description: String(raw.description ?? ''),
    specs: raw.specs && typeof raw.specs === 'object' ? raw.specs : {}
  };

  if (!Number.isInteger(product.id) || product.title === '' || Number.isNaN(product.price)) {
    return null;
  }

  return product;
}

// Относительные пути картинок (images/ps5.png) превращаем в адрес с учётом base
function getImageUrl(image) {
  if (/^(https?:)?\/\//.test(image)) {
    return image;
  }
  return getPublicUrl(image);
}

function normalizeProducts(data) {
  if (!Array.isArray(data)) {
    throw new ApiError('Некорректный формат данных: ожидался массив товаров.', 200);
  }
  return data.map(normalizeProduct).filter(Boolean);
}

// GET /products — список товаров
export async function getProducts(options = {}) {
  await mockDelay(options.signal);
  const data = await requestJson(PRODUCTS_URL, options);
  return normalizeProducts(data);
}

// GET /products/:id — один товар. Возвращает null, если товар не найден.
export async function getProductById(productId, options = {}) {
  const numericProductId = Number(productId);

  // Некорректный id из адреса (/catalog/abc) — сразу «не найден», без запроса
  if (!Number.isInteger(numericProductId) || numericProductId <= 0) {
    return null;
  }

  if (IS_MOCK_API) {
    // У mock-источника нет отдельного endpoint для одного товара,
    // поэтому загружаем весь список и ищем товар по id.
    const products = await getProducts(options);
    return products.find((product) => product.id === numericProductId) || null;
  }

  try {
    const data = await requestJson(`${PRODUCTS_URL}/${numericProductId}`, options);
    return normalizeProduct(data);
  } catch (error) {
    if (error.status === 404) {
      return null;
    }
    throw error;
  }
}
