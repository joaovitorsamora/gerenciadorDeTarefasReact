import styled from 'styled-components';
export const FilterWrapper = styled.section`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;
export const FilterHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
`;
export const Title = styled.h2`
  font-family: Fraunces, Georgia, serif;
  font-size: 1.55rem;
  line-height: 1.1;
  letter-spacing: -0.025em;
`;
export const Subtitle = styled.p`
  margin-top: 5px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.92rem;
`;
export const ClearButton = styled.button`
  flex: 0 0 auto;
  min-height: 38px;
  padding: 8px 11px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.85rem;
  font-weight: 800;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
`;
export const Group = styled.fieldset`
  display: grid;
  gap: 10px;
`;
export const Legend = styled.legend`
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.11em;
  text-transform: uppercase;
`;
export const CheckGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;
export const Option = styled.label<{ $checked: boolean }>`
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border: 1px solid ${({ theme, $checked }) => ($checked ? theme.colors.primary : theme.colors.border)};
  border-radius: 999px;
  background: ${({ theme, $checked }) => ($checked ? theme.colors.primarySoft : theme.colors.surface2)};
  color: ${({ theme, $checked }) => ($checked ? theme.colors.primary : theme.colors.textSecondary)};
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  transition: background ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.text};
  }
  input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: ${({ theme }) => theme.colors.primary};
  }
  .count {
    min-width: 22px;
    padding: 1px 6px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.74rem;
    text-align: center;
  }
`;
export const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;
export const TagButton = styled.button<{ $active: boolean }>`
  min-height: 38px;
  padding: 7px 11px;
  border: 1px solid ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.border)};
  border-radius: 999px;
  background: ${({ theme, $active }) => ($active ? theme.colors.accentSoft : theme.colors.surface2)};
  color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
  font-size: 0.86rem;
  font-weight: 800;
  transition: background ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition};
  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
  }
`;
export const EmptyTags = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.92rem;
`;
