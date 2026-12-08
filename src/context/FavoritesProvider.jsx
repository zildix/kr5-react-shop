import { useMemo } from 'react';
import { FavoritesContext } from './contexts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';

function sanitizeFavorites(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  // только целые id и без повторов
  return [...new Set(value.filter((id) => Number.isInteger(id)))];
}

// Избранное (самостоятельная доработка): отдельное состояние — массив id товаров.
function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useLocalStorage(
    STORAGE_KEYS.favorites,
    [],
    sanitizeFavorites
  );

  const value = useMemo(
    () => ({
      favoriteIds,
      favoritesCount: favoriteIds.length,
      isFavorite: (productId) => favoriteIds.includes(productId),
      toggleFavorite: (productId) =>
        setFavoriteIds((prevIds) =>
          prevIds.includes(productId)
            ? prevIds.filter((id) => id !== productId)
            : [...prevIds, productId]
        ),
      clearFavorites: () => setFavoriteIds([])
    }),
    [favoriteIds, setFavoriteIds]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export default FavoritesProvider;
