import { Box, Card, CardContent, Skeleton } from '@mui/material';

// Skeleton — «скелет» карточек, пока товары загружаются (доработка UX).
// Пользователь сразу видит форму будущего содержимого, страница не «прыгает».
function ProductListSkeleton({ count = 8 }) {
  return (
    <Box
      role="status"
      aria-label="Загрузка товаров"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 3
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Card key={index}>
          <Skeleton variant="rectangular" height={190} />
          <CardContent>
            <Skeleton variant="text" sx={{ fontSize: '1.2rem' }} />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="rounded" height={32} sx={{ mt: 2 }} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default ProductListSkeleton;
