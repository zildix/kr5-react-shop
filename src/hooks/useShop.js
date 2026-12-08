import { useContext } from 'react';
import {
  CartContext,
  ColorModeContext,
  FavoritesContext,
  NotificationContext
} from '../context/contexts';

// Хуки для чтения контекстов. Если компонент окажется вне провайдера,
// вместо непонятного undefined сразу будет понятная ошибка.
function useRequiredContext(context, name) {
  const value = useContext(context);

  if (value === null) {
    throw new Error(`${name} нужно использовать внутри AppProviders`);
  }

  return value;
}

export function useCart() {
  return useRequiredContext(CartContext, 'useCart');
}

export function useFavorites() {
  return useRequiredContext(FavoritesContext, 'useFavorites');
}

export function useColorMode() {
  return useRequiredContext(ColorModeContext, 'useColorMode');
}

export function useNotification() {
  return useRequiredContext(NotificationContext, 'useNotification');
}
