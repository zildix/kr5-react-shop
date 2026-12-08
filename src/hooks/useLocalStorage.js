import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage.js';

// Состояние, которое синхронизируется с localStorage.
// - начальное значение читается один раз (ленивая инициализация useState);
// - sanitize проверяет прочитанные данные: мусор из хранилища не попадает в состояние;
// - при каждом изменении значение сохраняется (useEffect + JSON.stringify);
// - событие storage синхронизирует данные между вкладками браузера.
export function useLocalStorage(key, initialValue, sanitize = (value) => value) {
  const [value, setValue] = useState(() => sanitize(loadFromStorage(key, initialValue)));

  useEffect(() => {
    saveToStorage(key, value);
  }, [key, value]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== key) {
        return;
      }
      setValue(sanitize(loadFromStorage(key, initialValue)));
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
    // sanitize и initialValue считаются неизменными для данного ключа
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue];
}
