import styled from 'styled-components';
export const ListaNav = styled.nav`
  margin-top: 18px;
`;
export const Lista = styled.ul`
  display: grid;
  gap: 8px;
`;
export const ListaItem = styled.li``;
export const Link = styled.button<{ $active: boolean }>`
  width: 100%;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 1px solid ${({ $active }) => ($active ? 'rgba(255,255,255,0.52)' : 'transparent')};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ $active }) => ($active ? 'rgba(255,255,255,0.16)' : 'transparent')};
  color: inherit;
  font-weight: 800;
  text-align: left;
  transition: background ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition};
  &:hover {
    background: rgba(255,255,255,0.12);
  }
  .label {
    display: inline-flex;
    align-items: center;
    gap: 9px;
  }
  .count {
    min-width: 28px;
    padding: 2px 7px;
    border-radius: 999px;
    background: rgba(255,255,255,0.16);
    font-size: 0.8rem;
    text-align: center;
  }
  svg {
    width: 18px;
    height: 18px;
  }
`;
