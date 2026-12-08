import CartProvider from './CartProvider';
import ColorModeProvider from './ColorModeProvider';
import FavoritesProvider from './FavoritesProvider';
import NotificationProvider from './NotificationProvider';

// Все провайдеры приложения в одном месте, чтобы main.jsx оставался коротким.
function AppProviders({ children }) {
  return (
    <ColorModeProvider>
      <NotificationProvider>
        <FavoritesProvider>
          <CartProvider>{children}</CartProvider>
        </FavoritesProvider>
      </NotificationProvider>
    </ColorModeProvider>
  );
}

export default AppProviders;
