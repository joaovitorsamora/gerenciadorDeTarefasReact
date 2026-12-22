import { Moon, Sun } from 'lucide-react';
import { useThemeMode } from '../../styles/useThemeMode';
import { IconButton } from './Header.styles';
export const HeaderThemeToogle = () => {
  const { theme, toggleTheme } = useThemeMode();
  const isLight = theme.name === 'light';
  return (
    <IconButton
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Ativar tema escuro' : 'Ativar tema claro'}
      aria-pressed={!isLight}
      title={isLight ? 'Tema escuro' : 'Tema claro'}
    >
      {isLight ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
    </IconButton>
  );
};
