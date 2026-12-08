import { Box, Typography } from '@mui/material';

// Единый заголовок страницы: h2 + описание + (необязательно) действия справа.
function PageHeader({ title, subtitle, children }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 2,
        mb: 3
      }}
    >
      <Box>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 800 }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {children}
    </Box>
  );
}

export default PageHeader;
