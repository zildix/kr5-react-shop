// Логика корзины в виде чистых функций (самостоятельная доработка).
// Корзина хранится как массив { productId, quantity }.
// Цены в корзине НЕ хранятся: они всегда берутся из актуальных данных товаров,
// поэтому «подделать» цену через localStorage нельзя.

import { getFinalPrice } from './productUtils.js';

export const MAX_QUANTITY = 10;

// Промокод -> процент скидки на сумму корзины (как в КР №4)
export const PROMO_CODES = {
  SALE10: 10,
  STUDENT15: 15,
  GAME5: 5
};

export function normalizePromoCode(code) {
  return String(code).trim().toUpperCase();
}

export function isValidPromoCode(code) {
  return Object.hasOwn(PROMO_CODES, normalizePromoCode(code));
}

function clampQuantity(quantity) {
  return Math.min(Math.max(1, quantity), MAX_QUANTITY);
}

export function addItem(cartItems, productId, quantity = 1) {
  const existing = cartItems.find((item) => item.productId === productId);

  if (existing) {
    return cartItems.map((item) =>
      item.productId === productId
        ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
        : item
    );
  }

  return [...cartItems, { productId, quantity: clampQuantity(quantity) }];
}

export function removeItem(cartItems, productId) {
  return cartItems.filter((item) => item.productId !== productId);
}

export function setItemQuantity(cartItems, productId, quantity) {
  if (quantity < 1) {
    return removeItem(cartItems, productId);
  }

  return cartItems.map((item) =>
    item.productId === productId ? { ...item, quantity: clampQuantity(quantity) } : item
  );
}

export function getCartCount(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function getItemQuantity(cartItems, productId) {
  const item = cartItems.find((cartItem) => cartItem.productId === productId);
  return item ? item.quantity : 0;
}

// Проверка данных, прочитанных из localStorage: оставляем только корректные позиции.
export function sanitizeCart(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(
      (item) =>
        item &&
        Number.isInteger(item.productId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    )
    .map((item) => ({ productId: item.productId, quantity: clampQuantity(item.quantity) }));
}

// Соединяем позиции корзины с товарами. Позиции, для которых товар
// не найден (удалён из каталога), отбрасываются.
export function getCartLines(cartItems, products) {
  return cartItems
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        return null;
      }

      const unitPrice = getFinalPrice(product);

      return {
        product,
        quantity: item.quantity,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
        lineFullPrice: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

// Итоги корзины через reduce: сумма без скидок, скидка товаров, промокод, итог.
export function calculateCartTotals(lines, promoCode = '') {
  const fullPrice = lines.reduce((sum, line) => sum + line.lineFullPrice, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const productDiscount = fullPrice - subtotal;

  const code = normalizePromoCode(promoCode);
  const promoPercent = Object.hasOwn(PROMO_CODES, code) ? PROMO_CODES[code] : 0;
  const promoDiscount = Math.round((subtotal * promoPercent) / 100);

  return {
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    fullPrice,
    productDiscount,
    subtotal,
    promoPercent,
    promoDiscount,
    total: subtotal - promoDiscount
  };
}
