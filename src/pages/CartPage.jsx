import { Link } from 'react-router-dom';
import { Alert, Box, Button, Paper, Typography } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import LoadError from '../components/LoadError';
import PageHeader from '../components/PageHeader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useShop';
import { calculateCartTotals, getCartLines } from '../utils/cartUtils';

// Полноценная корзина (самостоятельная доработка):
// список позиций, изменение количества, удаление, очистка, промокод, итог.
function CartPage() {
  useDocumentTitle('Корзина');
  const { cartItems, promoCode, changeQuantity, removeFromCart, clearCart } = useCart();
  // Цены берём из актуальных данных товаров (API), а не из localStorage
  const { products, isLoading, error, retry } = useProducts();

  if (cartItems.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 6 }, display: 'grid', gap: 2, justifyItems: 'center', textAlign: 'center' }}>
        <ShoppingCartOutlinedIcon sx={{ fontSize: 64, color: 'text.secondary' }} />
        <Typography variant="h4" component="h2">
          Корзина пуста
        </Typography>
        <Typography color="text.secondary">
          Добавьте товары из каталога — они сохранятся, даже если закрыть вкладку.
        </Typography>
        <Button component={Link} to="/catalog" variant="contained">
          Перейти в каталог
        </Button>
      </Paper>
    );
  }

  if (isLoading) {
    return (
      <Typography role="status" sx={{ py: 6, textAlign: 'center' }}>
        Загружаем актуальные цены…
      </Typography>
    );
  }

  if (error) {
    return <LoadError title="Не удалось загрузить корзину" error={error} onRetry={retry} />;
  }

  const lines = getCartLines(cartItems, products);
  const totals = calculateCartTotals(lines, promoCode);
  const missingCount = cartItems.length - lines.length;

  return (
    <Box>
      <PageHeader title="Корзина" subtitle={`Товаров в корзине: ${totals.count}`}>
        <Button color="error" onClick={clearCart}>
          Очистить корзину
        </Button>
      </PageHeader>

      {missingCount > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Некоторые товары больше не продаются и не учитываются в сумме.
        </Alert>
      )}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 340px' }, gap: 3, alignItems: 'start' }}>
        <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2 }} aria-label="Товары в корзине">
          {lines.map((line) => (
            <CartItem
              key={line.product.id}
              line={line}
              onChangeQuantity={changeQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </Box>

        <CartSummary totals={totals}>
          <Button component={Link} to="/order" variant="contained" size="large" fullWidth>
            Оформить заявку
          </Button>
          <Button component={Link} to="/catalog" fullWidth>
            Продолжить покупки
          </Button>
        </CartSummary>
      </Box>
    </Box>
  );
}

export default CartPage;
