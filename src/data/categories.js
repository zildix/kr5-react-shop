// Справочник категорий магазина.
// value совпадает с полем category в public/products.json,
// label — подпись, которую видит пользователь.
export const CATEGORIES = [
  { value: 'consoles', label: 'Консоли' },
  { value: 'audio', label: 'Аудио' },
  { value: 'monitors', label: 'Мониторы' },
  { value: 'accessories', label: 'Аксессуары' }
];

export const ALL_CATEGORIES = 'all';

export function getCategoryLabel(category) {
  const found = CATEGORIES.find((item) => item.value === category);
  return found ? found.label : category;
}

export function isKnownCategory(category) {
  return CATEGORIES.some((item) => item.value === category);
}
