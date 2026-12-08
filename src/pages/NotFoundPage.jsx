import { Link, useLocation } from 'react-router-dom';
import { Button, Paper, Stack, Typography } from '@mui/material';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

// Страница 404: показывается для любого адреса, которому не соответствует
// ни один маршрут (Route path="*").
function NotFoundPage() {
  useDocumentTitle('Страница не найдена');
  const location = useLocation();

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, md: 6 }, display: 'grid', gap: 2, justifyItems: 'start' }}>
      <Typography variant="h1" component="p" color="primary" sx={{ fontWeight: 800, fontSize: { xs: '4rem', md: '6rem' } }}>
        404
      </Typography>
      <Typography variant="h4" component="h2">
        Страница не найдена
      </Typography>
      <Typography color="text.secondary">
        Адреса <code>{location.pathname}</code> нет в магазине. Возможно, он был введён неправильно
        или такой страницы больше не существует.
      </Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button component={Link} to="/" variant="contained">
          Вернуться на главную
        </Button>
        <Button component={Link} to="/catalog" variant="outlined">
          Открыть каталог
        </Button>
      </Stack>
    </Paper>
  );
}

export default NotFoundPage;
