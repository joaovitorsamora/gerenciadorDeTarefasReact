import { createContext } from 'react';
import type { AppTheme } from './theme';
export interface ThemeModeContextValue {
  theme: AppTheme;
  toggleTheme: () => void;
}
export const ThemeModeContext = createContext<ThemeModeContextValue | undefined>(undefined);
