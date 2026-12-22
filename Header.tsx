import { HeaderLogo } from './HeaderLogo';
import { HeaderNav } from './HeaderNav';
import { HeaderSearch } from './HeaderSearch';
import { HeaderActions, HeaderContainer } from './Header.styles';
import { HeaderRight } from './HeaderRight';
import { HeaderThemeToogle } from './HeaderThemeToggle';
export const Header = () => (
  <HeaderContainer>
    <HeaderActions>
      <HeaderLogo />
      <HeaderNav />
      <HeaderSearch />
      <HeaderThemeToogle />
      <HeaderRight />
    </HeaderActions>
  </HeaderContainer>
);
