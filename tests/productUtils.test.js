// Тесты функций каталога. Запуск: npm test (встроенный в Node.js тест-раннер).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  filterProductsByCategory,
  getFinalPrice,
  getPreparedProducts,
  paginateProducts,
  searchProducts,
  sortProducts
} from '../src/utils/productUtils.js';

const products = JSON.parse(readFileSync(new URL('../public/products.json', import.meta.url)));

test('products.json: 12 товаров, уникальные id, числа и boolean', () => {
  assert.equal(products.length, 12);
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const product of products) {
    assert.equal(typeof product.price, 'number');
    assert.equal(typeof product.isAvailable, 'boolean');
  }
});

test('поиск не зависит от регистра и пробелов', () => {
  const result = searchProducts(products, '  XBOX ');
  assert.equal(result.length, 1);
  assert.equal(result[0].title, 'Microsoft Xbox Series X');
  assert.equal(searchProducts(products, '').length, 12);
  assert.equal(searchProducts(products, 'zzzz').length, 0);
});

test('фильтр по категории', () => {
  assert.equal(filterProductsByCategory(products, 'all').length, 12);
  const monitors = filterProductsByCategory(products, 'monitors');
  assert.ok(monitors.length > 0);
  assert.ok(monitors.every((p) => p.category === 'monitors'));
});

test('сортировка по цене учитывает скидку и не меняет исходный массив', () => {
  const before = products.map((p) => p.id);
  const sorted = sortProducts(products, 'price-asc');
  for (let i = 1; i < sorted.length; i += 1) {
    assert.ok(getFinalPrice(sorted[i - 1]) <= getFinalPrice(sorted[i]));
  }
  assert.deepEqual(products.map((p) => p.id), before);
});

test('итоговая цена со скидкой', () => {
  assert.equal(getFinalPrice({ price: 29990, discountPercent: 10 }), 26991);
  assert.equal(getFinalPrice({ price: 1000, discountPercent: 0 }), 1000);
});

test('цепочка поиск + категория + наличие', () => {
  const result = getPreparedProducts(products, 'монитор', 'monitors', 'default', true);
  assert.ok(result.every((p) => p.isAvailable && p.category === 'monitors'));
});

test('пагинация по 8 товаров и защита от выхода за границы', () => {
  assert.equal(paginateProducts(products, 1).items.length, 8);
  assert.equal(paginateProducts(products, 2).items.length, 4);
  assert.equal(paginateProducts(products, 99).currentPage, 2);
  assert.equal(paginateProducts([], 1).totalPages, 1);
});
