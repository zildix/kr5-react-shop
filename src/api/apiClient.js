// Общая часть API-слоя (ПР №23, доработана).
// Здесь собрано всё, что относится к HTTP-запросам: адрес API, задержка mock-режима,
// универсальная функция requestJson. Компоненты про fetch ничего не знают.

// Адрес настоящего backend API задаётся переменной окружения VITE_API_BASE_URL
// (файл .env.local). Если переменная пустая — работаем с mock-данными из папки public.
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const IS_MOCK_API = API_BASE_URL === '';

// Задержка mock-API, чтобы на локальном JSON были видны загрузка и skeleton.
const API_DELAY_MS = Number(import.meta.env.VITE_API_DELAY_MS ?? 400) || 0;

// Путь к файлу из public с учётом base (важно для GitHub Pages: /kr5-react-shop/).
export function getPublicUrl(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Задержка, которую можно прервать через AbortController
export function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Запрос отменён', 'AbortError'));
      return;
    }

    const timerId = setTimeout(resolve, ms);

    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timerId);
        reject(new DOMException('Запрос отменён', 'AbortError'));
      },
      { once: true }
    );
  });
}

export function mockDelay(signal) {
  return IS_MOCK_API && API_DELAY_MS > 0 ? delay(API_DELAY_MS, signal) : Promise.resolve();
}

// Универсальная функция запроса JSON.
// 1) выполняет fetch; 2) проверяет response.ok; 3) возвращает распарсенный JSON.
export async function requestJson(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new ApiError('Сервер недоступен. Проверьте подключение к сети.', 0);
  }

  if (!response.ok) {
    throw new ApiError(`Ошибка HTTP: ${response.status}`, response.status);
  }

  try {
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }
    throw new ApiError('Сервер вернул некорректный JSON.', response.status);
  }
}
