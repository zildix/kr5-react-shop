import { useMemo } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ThemeProvider } from '@mui/material/styles';
import { ColorModeContext } from './contexts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { createAppTheme } from '../theme/muiTheme';
import { STORAGE_KEYS } from '../utils/storage';

function sanitizeMode(value) {
  return value === 'light' || value === 'dark' ? value : null;
}

// Тёмная тема (самостоятельная доработка).
// Выбор пользователя хранится в localStorage. Если пользователь ничего не выбирал,
// используется системная настройка (prefers-color-scheme).
// ThemeProvider передаёт тему всем компонентам MUI, CssBaseline — базовый CSS.
function ColorModeProvider({ children }) {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  const [savedMode, setSavedMode] = useLocalStorage(STORAGE_KEYS.theme, null, sanitizeMode);

  const mode = savedMode ?? (prefersDark ? 'dark' : 'light');
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(
    () => ({
      mode,
      toggleColorMode: () => setSavedMode(mode === 'dark' ? 'light' : 'dark')
    }),
    [mode, setSavedMode]
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default ColorModeProvider;
