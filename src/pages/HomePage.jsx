import { Link } from 'react-router-dom';
import { Box, Button, Card, CardActionArea, CardContent, Paper, Stack, Typography } from '@mui/material';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import MonitorIcon from '@mui/icons-material/Monitor';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import LoadError from '../components/LoadError';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { CATEGORIES } from '../data/categories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCart, useNotification } from '../hooks/useShop';
import { countByCategory, getPopularProducts } from '../utils/productUtils';

const CATEGORY_ICONS = {
  consoles: <SportsEsportsIcon fontSize="large" />,
  audio: <HeadphonesIcon fontSize="large" />,
  monitors: <MonitorIcon fontSize="large" />,
  accessories: <KeyboardIcon fontSize="large" />
};

function HomePage() {
  useDocumentTitle('Главная');
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useCart();
  const { notify } = useNotification();

  const popularProducts = getPopularProducts(products, 4);

  function handleAddToCart(product) {
    addToCart(product.id);
    notify(`«${product.title}» добавлен в корзину`);
  }

  return (
    <Stack spacing={5}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 6 },
          borderRadius: 4,
          color: '#fff',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #7c3aed 100%)'
        }}
      >
        <Box sx={{ display: 'grid', gap: 2, maxWidth: 680 }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 800, fontSize: { xs: '2rem', md: '3rem' } }}>
            Игровая техника и аксессуары
          </Typography>
          <Typography sx={{ opacity: 0.9, fontSize: '1.1rem' }}>
            SPA-версия интернет-магазина ShopProject, который ранее был реализован на HTML, CSS и
            JavaScript (КР №1–4). Теперь — на React: каталог, корзина, избранное и заявка без
            перезагрузки страницы.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained" size="large" color="secondary">
              Перейти в каталог
            </Button>
            <Button
              component={Link}
              to="/order"
              variant="outlined"
              size="large"
              sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.7)' }}
            >
              Оставить заявку
            </Button>
          </Stack>
        </Box>
      </Paper>

      <Box component="section" aria-labelledby="categories-title">
        <Typography id="categories-title" variant="h5" component="h2" sx={{ mb: 2, fontWeight: 700 }}>
          Категории
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
          {CATEGORIES.map((category) => (
            <Card key={category.value}>
              <CardActionArea
                component={Link}
                to={`/catalog?category=${category.value}`}
                sx={{ p: 2, height: '100%' }}
              >
                <CardContent sx={{ display: 'grid', justifyItems: 'center', gap: 1, textAlign: 'center' }}>
                  <Box sx={{ color: 'primary.main' }}>{CATEGORY_ICONS[category.value]}</Box>
                  <Typography variant="h6" component="h3">
                    {category.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {isLoading || error ? ' ' : `Товаров: ${countByCategory(products, category.value)}`}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="popular-title">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, gap: 2 }}>
          <Typography id="popular-title" variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            Популярные товары
          </Typography>
          <Button component={Link} to="/catalog">
            Весь каталог →
          </Button>
        </Box>
        {isLoading && <ProductListSkeleton count={4} />}
        {error && <LoadError title="Не удалось загрузить товары" error={error} onRetry={retry} />}
        {!isLoading && !error && (
          <ProductList products={popularProducts} onAddToCart={handleAddToCart} />
        )}
      </Box>
    </Stack>
  );
}

export default HomePage;
