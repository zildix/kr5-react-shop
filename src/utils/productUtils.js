// Чистые функции обработки товаров (ПР №20).
// Они не зависят от React: принимают данные и возвращают новый результат,
// исходный массив не изменяют. Поэтому их легко тестировать (tests/productUtils.test.js).

import { ALL_CATEGORIES } from '../data/categories.js';

export const PRODUCTS_PER_PAGE = 8;

export const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price-asc', label: 'Сначала дешевле' },
  { value: 'price-desc', label: 'Сначала дороже' },
  { value: 'title-asc', label: 'По названию А–Я' },
  { value: 'rating-desc', label: 'По рейтингу' }
];

// 54990 -> "54 990 руб."
export function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

// Итоговая цена с учётом скидки товара (discountPercent из products.json)
export function getFinalPrice(product) {
  const discount = product.discountPercent || 0;
  return Math.round(product.price - (product.price * discount) / 100);
}

export function getProductStatus(product) {
  return product.isAvailable ? 'В наличии' : 'Нет в наличии';
}

export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === ALL_CATEGORIES) {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function filterAvailableProducts(products, onlyAvailable) {
  if (!onlyAvailable) {
    return products;
  }

  return products.filter((product) => product.isAvailable);
}

// Сортировка выполняется на копии массива: sort() изменяет массив,
// а состояние React и данные из API менять напрямую нельзя.
// Цена сравнивается с учётом скидки — именно её видит покупатель.
export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
  }

  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
  }

  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  if (sortType === 'rating-desc') {
    return productsCopy.sort((a, b) => b.rating - a.rating);
  }

  return productsCopy;
}

// Вся цепочка обработки: поиск -> категория -> наличие -> сортировка.
export function getPreparedProducts(
  products,
  query,
  category,
  sortType,
  onlyAvailable = false
) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = filterAvailableProducts(result, onlyAvailable);
  result = sortProducts(result, sortType);

  return result;
}

// Пагинация: возвращает товары текущей страницы и общее число страниц.
// Если номер страницы вышел за границы (например, после фильтрации),
// он приводится к допустимому диапазону.
export function paginateProducts(products, page, perPage = PRODUCTS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(products.length / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;

  return {
    items: products.slice(start, start + perPage),
    currentPage,
    totalPages
  };
}

// Похожие товары: та же категория, без самого товара.
export function getRelatedProducts(products, product, limit = 3) {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}

// Популярные товары для главной страницы: по рейтингу, только в наличии.
export function getPopularProducts(products, limit = 4) {
  return sortProducts(filterAvailableProducts(products, true), 'rating-desc').slice(0, limit);
}

export function countByCategory(products, category) {
  return products.filter((product) => product.category === category).length;
}
