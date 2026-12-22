import { useContext } from 'react';
import { ThemeModeContext } from './ThemeModeContext';
export const useThemeMode = () => {
  const context = useContext(ThemeModeContext);
  if (!context) throw new Error('useThemeMode precisa estar dentro de ThemeProvider');
  return context;
};
