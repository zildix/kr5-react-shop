import { Box } from '@mui/material';
import ProductCard from './ProductCard';
import { useCart } from '../hooks/useShop';

// Список товаров. Получает уже подготовленный массив (после поиска/фильтра/сортировки)
// и выводит его через map(). key={product.id} помогает React понять,
// какая карточка изменилась, добавилась или удалилась.
// Пустое состояние выводит родитель (CatalogPage), потому что только он знает
// условия поиска и умеет их сбросить.
function ProductList({ products, onAddToCart }) {
  const { getQuantity } = useCart();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 3
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          quantityInCart={getQuantity(product.id)}
        />
      ))}
    </Box>
  );
}

export default ProductList;
