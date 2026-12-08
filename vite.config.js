import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// base по умолчанию '/'. Для публикации на GitHub Pages сборка запускается
// с флагом --base=/kr5-react-shop/ (см. .github/workflows/deploy.yml).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
});
