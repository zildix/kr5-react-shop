import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';

// NavLink сам ставит класс "active" ссылке текущего маршрута — выделяем её через sx.
// (Функцию в variant у Button передавать нельзя: MUI ожидает строку.)
const navButtonSx = {
  '&.active': {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    textDecoration: 'underline',
    textUnderlineOffset: '6px'
  }
};

function Header() {
  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            ShopProject
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Учебный интернет-магазин на React
          </Typography>
        </Box>

        <Button component={NavLink} to="/" end color="inherit" sx={navButtonSx}>
          Главная
        </Button>
        <Button component={NavLink} to="/catalog" color="inherit" sx={navButtonSx}>
          Каталог
        </Button>
        <Button component={NavLink} to="/order" color="inherit" sx={navButtonSx}>
          Заявка
        </Button>
        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          sx={navButtonSx}
          startIcon={
            <Badge badgeContent={0} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
