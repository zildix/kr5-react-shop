import { useState } from 'react';
import { NavLink, Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HomeIcon from '@mui/icons-material/Home';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { useCart, useColorMode, useFavorites } from '../hooks/useShop';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', icon: <HomeIcon />, end: true },
  { to: '/catalog', label: 'Каталог', icon: <StorefrontIcon /> },
  { to: '/order', label: 'Заявка', icon: <AssignmentIcon /> },
  { to: '/favorites', label: 'Избранное', icon: <FavoriteIcon />, badge: 'favorites' },
  { to: '/cart', label: 'Корзина', icon: <ShoppingCartIcon />, badge: 'cart' }
];

// NavLink сам добавляет класс "active" ссылке текущего маршрута.
// Через sx выделяем активный пункт меню (а не только цветом — ещё и подчёркиванием).
const activeLinkSx = {
  '&.active': {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    textDecoration: 'underline',
    textUnderlineOffset: '6px'
  }
};

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { mode, toggleColorMode } = useColorMode();

  const badges = { cart: cartCount, favorites: favoritesCount };

  function renderLabel(item) {
    if (!item.badge) {
      return item.label;
    }
    return (
      <Badge badgeContent={badges[item.badge]} color="secondary" max={99} sx={{ pr: 1.5 }}>
        {item.label}
      </Badge>
    );
  }

  return (
    <AppBar position="sticky" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1, minHeight: { xs: 64, md: 72 } }}>
          <IconButton
            color="inherit"
            edge="start"
            aria-label="Открыть меню"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            component={RouterLink}
            to="/"
            sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none', minWidth: 0 }}
          >
            <Typography variant="h6" component="h1" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
              ShopProject
            </Typography>
            <Typography
              variant="body2"
              sx={{ opacity: 0.85, display: { xs: 'none', sm: 'block' } }}
            >
              Учебный интернет-магазин на React
            </Typography>
          </Box>

          <Box
            component="nav"
            aria-label="Основная навигация"
            sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}
          >
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.end}
                color="inherit"
                sx={activeLinkSx}
              >
                {renderLabel(item)}
              </Button>
            ))}
          </Box>

          <Tooltip title={mode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}>
            <IconButton
              color="inherit"
              onClick={toggleColorMode}
              aria-label={mode === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            >
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <IconButton
            component={RouterLink}
            to="/cart"
            color="inherit"
            aria-label={`Корзина, товаров: ${cartCount}`}
            sx={{ display: { md: 'none' } }}
          >
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        id="mobile-menu"
        anchor="left"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      >
        <Box sx={{ width: 260 }} role="presentation">
          <Typography variant="h6" component="p" sx={{ px: 2, py: 2, fontWeight: 800 }}>
            ShopProject
          </Typography>
          <Divider />
          <List component="nav" aria-label="Мобильная навигация">
            {NAV_ITEMS.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.end}
                onClick={() => setIsMenuOpen(false)}
                sx={{ '&.active': { bgcolor: 'action.selected', fontWeight: 700 } }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={renderLabel(item)} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Header;
