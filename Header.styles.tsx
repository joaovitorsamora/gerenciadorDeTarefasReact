import styled from 'styled-components';
export const HeaderContainer = styled.header`
  position: sticky;
  top: 10px;
  z-index: 100;
  padding: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  backdrop-filter: blur(18px);
  @media (min-width: 760px) {
    padding: 14px 18px;
  }
`;
export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex-wrap: wrap;
  @media (min-width: 900px) {
    flex-wrap: nowrap;
  }
`;
export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-family: Fraunces, Georgia, serif;
  font-size: 1.45rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  white-space: nowrap;
  .mark {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border-radius: 13px;
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
    box-shadow: ${({ theme }) => theme.shadow.sm};
  }
`;
export const Nav = styled.nav`
  display: none;
  margin-left: 6px;
  ul {
    display: flex;
    gap: 4px;
  }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    padding: 8px 11px;
    border-radius: 999px;
    color: ${({ theme }) => theme.colors.textSecondary};
    text-decoration: none;
    font-size: 0.92rem;
    font-weight: 700;
    transition: background ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  }
  a:hover {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
  @media (min-width: 1080px) {
    display: block;
  }
`;
export const SearchForm = styled.form`
  order: 3;
  width: 100%;
  min-width: 0;
  position: relative;
  svg {
    position: absolute;
    left: 14px;
    top: 50%;
    width: 19px;
    height: 19px;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.textSecondary};
    pointer-events: none;
  }
  input {
    width: 100%;
    min-height: 46px;
    padding: 11px 46px 11px 42px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
    outline: none;
    transition: border-color ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition};
  }
  input::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  input:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
  .clear {
    position: absolute;
    right: 6px;
    top: 50%;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    transform: translateY(-50%);
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .clear:hover {
    background: ${({ theme }) => theme.colors.surfaceStrong};
    color: ${({ theme }) => theme.colors.text};
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
  }
  @media (min-width: 900px) {
    order: initial;
    width: min(360px, 34vw);
    margin-left: auto;
  }
`;
export const IconButton = styled.button`
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.surface2};
  color: ${({ theme }) => theme.colors.text};
  transition: background ${({ theme }) => theme.transition}, transform ${({ theme }) => theme.transition};
  &:hover {
    background: ${({ theme }) => theme.colors.surfaceStrong};
    transform: translateY(-1px);
  }
  svg {
    width: 20px;
    height: 20px;
  }
`;
export const AuthActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  @media (min-width: 900px) {
    margin-left: 0;
  }
`;
