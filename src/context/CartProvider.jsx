import { useMemo } from 'react';
import { CartContext } from './contexts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/storage';
import {
  PROMO_CODES,
  addItem,
  getCartCount,
  getItemQuantity,
  isValidPromoCode,
  normalizePromoCode,
  removeItem,
  sanitizeCart,
  setItemQuantity
} from '../utils/cartUtils';

function sanitizePromo(value) {
  return typeof value === 'string' && isValidPromoCode(value) ? normalizePromoCode(value) : '';
}

// Полноценная корзина (самостоятельная доработка):
// массив позиций { productId, quantity } + промокод, всё сохраняется в localStorage.
function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage(STORAGE_KEYS.cart, [], sanitizeCart);
  const [promoCode, setPromoCode] = useLocalStorage(STORAGE_KEYS.promo, '', sanitizePromo);

  const value = useMemo(() => {
    function addToCart(productId, quantity = 1) {
      setCartItems((prevItems) => addItem(prevItems, productId, quantity));
    }

    function removeFromCart(productId) {
      setCartItems((prevItems) => removeItem(prevItems, productId));
    }

    function changeQuantity(productId, quantity) {
      setCartItems((prevItems) => setItemQuantity(prevItems, productId, quantity));
    }

    function clearCart() {
      setCartItems([]);
      setPromoCode('');
    }

    function applyPromoCode(code) {
      const normalized = normalizePromoCode(code);

      if (normalized === '') {
        return { ok: false, message: 'Введите промокод.' };
      }

      if (!isValidPromoCode(normalized)) {
        return { ok: false, message: `Промокод «${normalized}» не найден.` };
      }

      setPromoCode(normalized);
      return {
        ok: true,
        message: `Промокод ${normalized} применён: скидка ${PROMO_CODES[normalized]}%.`
      };
    }

    function removePromoCode() {
      setPromoCode('');
    }

    return {
      cartItems,
      cartCount: getCartCount(cartItems),
      promoCode,
      getQuantity: (productId) => getItemQuantity(cartItems, productId),
      addToCart,
      removeFromCart,
      changeQuantity,
      clearCart,
      applyPromoCode,
      removePromoCode
    };
  }, [cartItems, promoCode, setCartItems, setPromoCode]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
