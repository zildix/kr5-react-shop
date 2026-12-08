// Объекты контекстов приложения.
// Контекст позволяет передать данные любому вложенному компоненту без «проброса»
// props через все уровни (prop drilling). Провайдеры лежат в отдельных .jsx-файлах,
// хуки для чтения — в src/hooks.
import { createContext } from 'react';

export const CartContext = createContext(null);
export const FavoritesContext = createContext(null);
export const ColorModeContext = createContext(null);
export const NotificationContext = createContext(null);
