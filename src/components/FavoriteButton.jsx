import { IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useFavorites } from '../hooks/useShop';

// Кнопка «в избранное». aria-pressed сообщает экранному диктору состояние кнопки.
function FavoriteButton({ product, sx }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(product.id);

  return (
    <IconButton
      onClick={() => toggleFavorite(product.id)}
      aria-pressed={active}
      aria-label={active ? `Убрать «${product.title}» из избранного` : `Добавить «${product.title}» в избранное`}
      color={active ? 'error' : 'default'}
      sx={sx}
    >
      {active ? <FavoriteIcon /> : <FavoriteBorderIcon />}
    </IconButton>
  );
}

export default FavoriteButton;
