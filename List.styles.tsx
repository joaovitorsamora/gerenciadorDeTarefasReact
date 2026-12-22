import styled from 'styled-components';
export const ListAside = styled.section`
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;
export const ListTitle = styled.h2`
  font-family: Fraunces, Georgia, serif;
  font-size: 1.55rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
`;
export const ListSubtitle = styled.p`
  margin-top: 6px;
  opacity: 0.82;
  font-size: 0.92rem;
`;
