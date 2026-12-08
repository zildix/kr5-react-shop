import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Link as MuiLink,
  Paper,
  Rating,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getProductById, getProducts } from '../api/productsApi';
import FavoriteButton from '../components/FavoriteButton';
import LoadError from '../components/LoadError';
import PriceBlock from '../components/PriceBlock';
import ProductList from '../components/ProductList';
import { getCategoryLabel } from '../data/categories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCart, useNotification } from '../hooks/useShop';
import { getRelatedProducts } from '../utils/productUtils';

// Страница товара по параметру маршрута /catalog/:productId (ПР №22–23).
function ProductPage() {
  // useParams возвращает параметры из адреса. productId — строка ("1"),
  // в число её преобразует API-слой (getProductById).
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const { addToCart, getQuantity } = useCart();
  const { notify } = useNotification();

  useDocumentTitle(product ? product.title : isLoading ? 'Загрузка товара' : 'Товар не найден');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, { signal: controller.signal });
        setProduct(loadedProduct);

        // Похожие товары (доработка). Ошибка здесь не критична — просто не покажем блок.
        if (loadedProduct) {
          try {
            const allProducts = await getProducts({ signal: controller.signal });
            setRelatedProducts(getRelatedProducts(allProducts, loadedProduct));
          } catch (relatedError) {
            if (relatedError.name === 'AbortError') {
              throw relatedError;
            }
            setRelatedProducts([]);
          }
        } else {
          setRelatedProducts([]);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    // Если пользователь перейдёт к другому товару, старый запрос будет отменён
    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  function handleAddToCart(item) {
    addToCart(item.id);
    notify(`«${item.title}» добавлен в корзину`);
  }

  const backButton = (
    <Button component={Link} to="/catalog" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
      Назад в каталог
    </Button>
  );

  if (isLoading) {
    return (
      <Box role="status" aria-label="Загрузка товара">
        {backButton}
        <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '400px 1fr' } }}>
          <Skeleton variant="rectangular" height={360} />
          <CardContent>
            <Skeleton variant="text" sx={{ fontSize: '2.2rem' }} />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="70%" />
            <Skeleton variant="rounded" height={48} width={220} sx={{ mt: 3 }} />
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        {backButton}
        <LoadError title="Не удалось загрузить товар" error={error} onRetry={handleRetry} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Paper variant="outlined" sx={{ p: 4, display: 'grid', gap: 2, justifyItems: 'start' }}>
        <Typography variant="h4" component="h2">
          Товар не найден
        </Typography>
        <Typography color="text.secondary">
          Товара с номером «{productId}» нет в каталоге. Проверьте адрес страницы или вернитесь в
          каталог.
        </Typography>
        <Button component={Link} to="/catalog" variant="contained">
          Вернуться в каталог
        </Button>
      </Paper>
    );
  }

  const quantityInCart = getQuantity(product.id);
  const specs = Object.entries(product.specs);

  return (
    <Box>
      <Breadcrumbs aria-label="Навигационная цепочка" sx={{ mb: 2 }}>
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          Главная
        </MuiLink>
        <MuiLink component={Link} to="/catalog" underline="hover" color="inherit">
          Каталог
        </MuiLink>
        <MuiLink
          component={Link}
          to={`/catalog?category=${product.category}`}
          underline="hover"
          color="inherit"
        >
          {getCategoryLabel(product.category)}
        </MuiLink>
        <Typography color="text.primary">{product.title}</Typography>
      </Breadcrumbs>

      <Card
        component="article"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '400px 1fr' }, mb: 4 }}
      >
        {product.image && (
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ height: { xs: 280, md: '100%' }, maxHeight: 460, objectFit: 'contain', bgcolor: '#fff', p: 3 }}
          />
        )}

        <CardContent sx={{ display: 'grid', gap: 2, alignContent: 'start', p: { xs: 2, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 800, flexGrow: 1 }}>
              {product.title}
            </Typography>
            <FavoriteButton product={product} />
          </Box>

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip label={`Категория: ${getCategoryLabel(product.category)}`} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            {product.discountPercent > 0 && (
              <Chip label={`Скидка ${product.discountPercent}%`} color="error" />
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Rating value={product.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" color="text.secondary">
                Рейтинг: {product.rating}
              </Typography>
            </Box>
          </Stack>

          <Typography color="text.secondary">{product.description}</Typography>

          <PriceBlock product={product} size="large" />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              size="large"
              startIcon={<AddShoppingCartIcon />}
              disabled={!product.isAvailable}
              onClick={() => handleAddToCart(product)}
            >
              {!product.isAvailable
                ? 'Нет в наличии'
                : quantityInCart > 0
                  ? `Добавить ещё (в корзине: ${quantityInCart})`
                  : 'Добавить в корзину'}
            </Button>
            <Button component={Link} to={`/order?product=${product.id}`} variant="outlined" size="large">
              Оставить заявку
            </Button>
          </Stack>

          {quantityInCart > 0 && (
            <Alert severity="success" action={<Button component={Link} to="/cart" color="inherit" size="small">Перейти</Button>}>
              Товар в корзине: {quantityInCart} шт.
            </Alert>
          )}

          {specs.length > 0 && (
            <Box>
              <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                Характеристики
              </Typography>
              <Table size="small" aria-label="Характеристики товара">
                <TableBody>
                  {specs.map(([name, value]) => (
                    <TableRow key={name}>
                      <TableCell component="th" scope="row" sx={{ color: 'text.secondary', width: '45%' }}>
                        {name}
                      </TableCell>
                      <TableCell>{value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        </CardContent>
      </Card>

      {relatedProducts.length > 0 && (
        <Box component="section" aria-labelledby="related-title">
          <Typography id="related-title" variant="h5" component="h2" sx={{ mb: 2, fontWeight: 700 }}>
            Похожие товары
          </Typography>
          <ProductList products={relatedProducts} onAddToCart={handleAddToCart} />
        </Box>
      )}

      <Box sx={{ mt: 3 }}>{backButton}</Box>
    </Box>
  );
}

export default ProductPage;
