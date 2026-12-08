import { Link } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Rating,
  Stack,
  Typography
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { getCategoryLabel } from '../data/categories';
import FavoriteButton from './FavoriteButton';
import PriceBlock from './PriceBlock';

// Карточка одного товара. Отвечает только за отображение:
// данные приходят через props (product), действие «Добавить» — тоже через props
// (onAddToCart), чтобы карточка не знала, как устроена корзина.
function ProductCard({ product, onAddToCart, quantityInCart = 0 }) {
  const productUrl = `/catalog/${product.id}`;

  return (
    <Card
      component="article"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'box-shadow 0.2s, transform 0.2s',
        '&:hover': { boxShadow: 4, transform: 'translateY(-2px)' }
      }}
    >
      <FavoriteButton
        product={product}
        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1, bgcolor: 'background.paper' }}
      />

      {product.discountPercent > 0 && (
        <Chip
          label={`−${product.discountPercent}%`}
          color="error"
          size="small"
          sx={{ position: 'absolute', top: 12, left: 12, zIndex: 1, fontWeight: 700 }}
        />
      )}

      {product.image && (
        <Link to={productUrl} tabIndex={-1} aria-hidden="true">
          <CardMedia
            component="img"
            height="190"
            image={product.image}
            alt={product.title}
            loading="lazy"
            sx={{ objectFit: 'contain', bgcolor: '#ffffff', p: 2 }}
          />
        </Link>
      )}

      <CardContent sx={{ flexGrow: 1, display: 'grid', gap: 1, alignContent: 'start' }}>
        <Typography variant="h6" component="h3" sx={{ fontSize: '1.05rem', lineHeight: 1.3 }}>
          <Box
            component={Link}
            to={productUrl}
            sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
          >
            {product.title}
          </Box>
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" />
          <Typography variant="body2" color="text.secondary">
            {product.rating}
          </Typography>
        </Box>

        <PriceBlock product={product} />

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip label={getCategoryLabel(product.category)} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, gap: 1, flexWrap: 'wrap' }}>
        <Button component={Link} to={productUrl} size="small" variant="outlined">
          Подробнее
        </Button>
        <Button
          size="small"
          variant="contained"
          startIcon={product.isAvailable ? <AddShoppingCartIcon /> : null}
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {!product.isAvailable
            ? 'Недоступно'
            : quantityInCart > 0
              ? `В корзине: ${quantityInCart}`
              : 'Добавить'}
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
