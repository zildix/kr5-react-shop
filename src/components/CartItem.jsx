import { Link } from 'react-router-dom';
import { Box, IconButton, Paper, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import { MAX_QUANTITY } from '../utils/cartUtils';
import { formatPrice } from '../utils/productUtils';

// Одна позиция корзины: картинка, название, цена, количество (1–10), удаление.
function CartItem({ line, onChangeQuantity, onRemove }) {
  const { product, quantity, unitPrice, lineTotal } = line;

  return (
    <Paper
      component="li"
      variant="outlined"
      sx={{
        p: 2,
        display: 'grid',
        gridTemplateColumns: { xs: '72px 1fr', sm: '88px 1fr auto auto' },
        gap: 2,
        alignItems: 'center'
      }}
    >
      <Box
        component="img"
        src={product.image}
        alt={product.title}
        sx={{ width: '100%', aspectRatio: '1', objectFit: 'contain', bgcolor: '#fff', borderRadius: 1 }}
      />

      <Box sx={{ minWidth: 0 }}>
        <Typography
          component={Link}
          to={`/catalog/${product.id}`}
          sx={{ fontWeight: 600, color: 'text.primary', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          {product.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {formatPrice(unitPrice)} за шт.
          {product.discountPercent > 0 && ` (скидка ${product.discountPercent}%)`}
        </Typography>
        {!product.isAvailable && (
          <Typography variant="body2" color="error">
            Товар закончился — уточним сроки в заявке
          </Typography>
        )}
      </Box>

      <Box
        sx={{ display: 'flex', alignItems: 'center', gap: 0.5, gridColumn: { xs: '2', sm: 'auto' } }}
        role="group"
        aria-label={`Количество товара ${product.title}`}
      >
        <IconButton
          size="small"
          aria-label="Уменьшить количество"
          onClick={() => onChangeQuantity(product.id, quantity - 1)}
          disabled={quantity <= 1}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>
        <Typography sx={{ minWidth: 28, textAlign: 'center', fontWeight: 700 }} aria-live="polite">
          {quantity}
        </Typography>
        <IconButton
          size="small"
          aria-label="Увеличить количество"
          onClick={() => onChangeQuantity(product.id, quantity + 1)}
          disabled={quantity >= MAX_QUANTITY}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          justifyContent: 'space-between',
          gridColumn: { xs: '1 / -1', sm: 'auto' }
        }}
      >
        <Typography sx={{ fontWeight: 800, minWidth: 110, textAlign: 'right' }}>
          {formatPrice(lineTotal)}
        </Typography>
        <Tooltip title="Удалить из корзины">
          <IconButton aria-label={`Удалить ${product.title} из корзины`} onClick={() => onRemove(product.id)}>
            <DeleteOutlineIcon />
          </IconButton>
        </Tooltip>
      </Box>
    </Paper>
  );
}

export default CartItem;
