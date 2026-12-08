import { Box, Typography } from '@mui/material';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

// Цена товара: итоговая цена и, если есть скидка, старая цена зачёркнутой.
function PriceBlock({ product, size = 'medium' }) {
  const finalPrice = getFinalPrice(product);
  const hasDiscount = product.discountPercent > 0;

  return (
    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
      <Typography
        variant={size === 'large' ? 'h4' : 'h6'}
        component="p"
        sx={{ fontWeight: 800 }}
      >
        {formatPrice(finalPrice)}
      </Typography>
      {hasDiscount && (
        <Typography
          component="p"
          color="text.secondary"
          sx={{ textDecoration: 'line-through' }}
          aria-label={`Старая цена ${formatPrice(product.price)}`}
        >
          {formatPrice(product.price)}
        </Typography>
      )}
    </Box>
  );
}

export default PriceBlock;
