import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_QUANTITY,
  addItem,
  calculateCartTotals,
  getCartCount,
  getCartLines,
  removeItem,
  sanitizeCart,
  setItemQuantity
} from '../src/utils/cartUtils.js';

const products = [
  { id: 1, title: 'A', price: 10000, discountPercent: 0 },
  { id: 2, title: 'B', price: 5000, discountPercent: 10 }
];

test('добавление: новая позиция и увеличение количества', () => {
  let cart = addItem([], 1);
  cart = addItem(cart, 1);
  cart = addItem(cart, 2);
  assert.deepEqual(cart, [
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 1 }
  ]);
  assert.equal(getCartCount(cart), 3);
});

test('количество ограничено от 1 до MAX_QUANTITY, 0 удаляет позицию', () => {
  const cart = [{ productId: 1, quantity: 1 }];
  assert.equal(setItemQuantity(cart, 1, 99)[0].quantity, MAX_QUANTITY);
  assert.deepEqual(setItemQuantity(cart, 1, 0), []);
  assert.deepEqual(removeItem(cart, 1), []);
});

test('исходный массив не изменяется (иммутабельность)', () => {
  const cart = [{ productId: 1, quantity: 1 }];
  addItem(cart, 1);
  assert.equal(cart[0].quantity, 1);
});

test('сумма, скидка товара и промокод', () => {
  const lines = getCartLines(
    [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
      { productId: 999, quantity: 1 }
    ],
    products
  );
  assert.equal(lines.length, 2); // несуществующий товар отброшен

  const totals = calculateCartTotals(lines, ' sale10 ');
  assert.equal(totals.fullPrice, 25000);
  assert.equal(totals.productDiscount, 500);
  assert.equal(totals.subtotal, 24500);
  assert.equal(totals.promoPercent, 10);
  assert.equal(totals.promoDiscount, 2450);
  assert.equal(totals.total, 22050);

  assert.equal(calculateCartTotals(lines, 'WRONG').total, 24500);
});

test('мусор из localStorage отбрасывается', () => {
  assert.deepEqual(sanitizeCart('строка'), []);
  assert.deepEqual(
    sanitizeCart([{ productId: 1, quantity: 50 }, { productId: 'x', quantity: 1 }, null]),
    [{ productId: 1, quantity: MAX_QUANTITY }]
  );
});
