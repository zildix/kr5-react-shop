// Безопасная работа с localStorage.
// localStorage хранит только строки, поэтому объекты сохраняются через JSON.stringify,
// а читаются через JSON.parse. Любое обращение обёрнуто в try/catch:
// хранилище может быть недоступно (приватный режим, переполнение),
// а сохранённая строка — повреждена. Тогда возвращается значение по умолчанию.

export const STORAGE_KEYS = {
  cart: 'kr5-react-shop-cart',
  promo: 'kr5-react-shop-promo',
  favorites: 'kr5-react-shop-favorites',
  theme: 'kr5-react-shop-theme',
  orderDraft: 'kr5-react-shop-order-draft',
  lastOrder: 'kr5-react-shop-last-order'
};

export function loadFromStorage(key, fallback) {
  try {
    const text = localStorage.getItem(key);

    if (text === null) {
      return fallback;
    }

    return JSON.parse(text);
  } catch {
    // Повреждённые данные удаляем, чтобы ошибка не повторялась
    removeFromStorage(key);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // хранилище недоступно — ничего не делаем
  }
}
