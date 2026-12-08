import { Alert, AlertTitle, Button } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

// Сообщение об ошибке загрузки с кнопкой повторной попытки.
// Используется в каталоге, на странице товара, в корзине и т. д.
function LoadError({ title = 'Не удалось загрузить данные', error, onRetry }) {
  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" startIcon={<RefreshIcon />} onClick={onRetry}>
          Попробовать снова
        </Button>
      }
    >
      <AlertTitle>{title}</AlertTitle>
      {error}
    </Alert>
  );
}

export default LoadError;
