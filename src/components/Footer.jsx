import { Box, Container, Link, Typography } from '@mui/material';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{ mt: 'auto', py: 3, borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <Container
        maxWidth="lg"
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} ShopProject — КР №5, «Фронтенд и бэкенд разработка»
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Бушмелев В. А., ЭФБО-08-25 ·{' '}
          <Link href="https://github.com/zildix/kr5-react-shop" target="_blank" rel="noreferrer">
            GitHub
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
