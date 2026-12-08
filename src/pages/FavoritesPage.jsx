import { Link } from 'react-router-dom';
import { Box, Button, Paper, Typography } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LoadError from '../components/LoadError';
import PageHeader from '../components/PageHeader';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCart, useFavorites, useNotification } from '../hooks/useShop';

// Страница избранного (дополнительный маршрут /favorites).
function FavoritesPage() {
  useDocumentTitle('Избранное');
  const { favoriteIds, clearFavorites } = useFavorites();
  const { addToCart } = useCart();
  const { notify } = useNotification();
  const { products, isLoading, error, retry } = useProducts();

  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id));

  function handleAddToCart(product) {
    addToCart(product.id);
    notify(`«${product.title}» добавлен в корзину`);
  }

  if (favoriteIds.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: { xs: 3, md: 6 }, display: 'grid', gap: 2, justifyItems: 'center', textAlign: 'center' }}>
        <FavoriteBorderIcon sx={{ fontSize: 64, color: 'text.secondary' }} />
        <Typography variant="h4" component="h2">
          В избранном пока пусто
        </Typography>
        <Typography color="text.secondary">
          Нажмите на сердечко на карточке товара, чтобы сохранить его здесь.
        </Typography>
        <Button component={Link} to="/catalog" variant="contained">
          Перейти в каталог
        </Button>
      </Paper>
    );
  }

  return (
    <Box>
      <PageHeader title="Избранное" subtitle={`Сохранено товаров: ${favoriteIds.length}`}>
        <Button color="error" onClick={clearFavorites}>
          Очистить избранное
        </Button>
      </PageHeader>
      {isLoading && <ProductListSkeleton count={Math.min(favoriteIds.length, 8)} />}
      {error && <LoadError title="Не удалось загрузить избранное" error={error} onRetry={retry} />}
      {!isLoading && !error && (
        <ProductList products={favoriteProducts} onAddToCart={handleAddToCart} />
      )}
    </Box>
  );
}

export default FavoritesPage;
