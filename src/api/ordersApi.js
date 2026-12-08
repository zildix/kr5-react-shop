// API-слой заявок (самостоятельная доработка: имитация отправки).
// Сейчас backend нет, поэтому submitOrder имитирует POST-запрос:
// ждёт ~1 секунду и возвращает номер заявки. Когда появится backend
// (VITE_API_BASE_URL), функция отправит настоящий POST /orders — страница не изменится.

import { API_BASE_URL, IS_MOCK_API, delay, requestJson } from './apiClient.js';

export async function submitOrder(order, options = {}) {
  if (!IS_MOCK_API) {
    return requestJson(`${API_BASE_URL}/orders`, {
      ...options,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
  }

  await delay(1000, options.signal);

  return {
    id: `ORD-${Date.now().toString().slice(-6)}`,
    createdAt: new Date().toISOString(),
    status: 'accepted'
  };
}
