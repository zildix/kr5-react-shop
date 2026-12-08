import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';

// Загрузка списка товаров через API-слой (логика ПР №23).
// Вынесена в собственный хук, потому что список нужен нескольким страницам:
// каталог, главная, корзина, избранное, заявка. Без хука один и тот же
// useEffect пришлось бы копировать в 5 файлов.
//
// Возвращает: products, isLoading, error и retry() для повторной загрузки.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    // AbortController отменяет запрос, если компонент размонтирован
    // или эффект перезапущен (например, при повторной загрузке).
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({ signal: controller.signal });
        setProducts(loadedProducts);
      } catch (err) {
        // Отмена запроса — не ошибка для пользователя
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        // Отменённый запрос не должен выключать индикатор загрузки нового запроса
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  function retry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  return { products, isLoading, error, retry };
}
