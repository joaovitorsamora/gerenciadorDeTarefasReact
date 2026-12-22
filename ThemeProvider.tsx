import { ThemeProvider as StyledTheme } from 'styled-components';
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { darkTheme, lightTheme, type AppTheme } from './theme';
import { GlobalStyles } from './global';
import { ThemeModeContext } from './ThemeModeContext';
const getInitialTheme = (): AppTheme => {
  const saved = localStorage.getItem('theme-mode');
  if (saved === 'dark') return darkTheme;
  if (saved === 'light') return lightTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? darkTheme : lightTheme;
};
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<AppTheme>(getInitialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme.name;
    document.documentElement.style.colorScheme = theme.name;
  }, [theme]);
  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current.name === 'light' ? darkTheme : lightTheme;
      localStorage.setItem('theme-mode', next.name);
      return next;
    });
  }, []);
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return (
    <ThemeModeContext.Provider value={value}>
      <StyledTheme theme={theme}>
        <GlobalStyles />
        {children}
      </StyledTheme>
    </ThemeModeContext.Provider>
  );
};
