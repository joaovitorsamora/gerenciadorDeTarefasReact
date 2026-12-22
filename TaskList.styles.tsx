import styled, { keyframes } from 'styled-components';
import ReactPaginate from 'react-paginate';
const pulse = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
`;
export const ListSection = styled.section`
  padding: clamp(20px, 4vw, 30px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;
export const ListHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  h2 {
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(1.7rem, 4vw, 2.3rem);
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  p {
    margin-top: 7px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .result-count {
    padding: 8px 12px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.88rem;
    font-weight: 900;
  }
`;
export const GroupTitle = styled.h3`
  margin: 24px 0 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  &:first-of-type {
    margin-top: 0;
  }
`;
export const ListContainer = styled.ul`
  display: grid;
  gap: 12px;
  color: ${({ theme }) => theme.colors.text};
`;
export const ListItem = styled.li``;
export const Card = styled.article<{ $done: boolean }>`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 14px;
  padding: 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, $done }) => ($done ? theme.colors.surface2 : theme.colors.surface)};
  transition: border-color ${({ theme }) => theme.transition}, transform ${({ theme }) => theme.transition}, background ${({ theme }) => theme.transition};
  &:hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    transform: translateY(-1px);
  }
  .check {
    width: 26px;
    height: 26px;
    margin-top: 2px;
    accent-color: ${({ theme }) => theme.colors.primary};
    cursor: pointer;
  }
  .content {
    min-width: 0;
  }
  .title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
  }
  .title {
    min-width: 0;
    overflow-wrap: anywhere;
    font-size: 1.04rem;
    font-weight: 850;
    line-height: 1.35;
    text-decoration: ${({ $done }) => ($done ? 'line-through' : 'none')};
    color: ${({ theme, $done }) => ($done ? theme.colors.textSecondary : theme.colors.text)};
    cursor: pointer;
  }
  .actions {
    display: flex;
    flex: 0 0 auto;
    gap: 6px;
  }
  .icon-action {
    width: 40px;
    height: 40px;
    display: grid;
    place-items: center;
    border: 1px solid transparent;
    border-radius: 50%;
    background: transparent;
    color: ${({ theme }) => theme.colors.textSecondary};
    transition: background ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  }
  .icon-action:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
  .icon-action.danger:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.danger};
  }
  .confirm-delete {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-top: 14px;
    padding: 12px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.danger};
    font-weight: 800;
  }
  .confirm-delete button {
    min-height: 38px;
    padding: 8px 12px;
    border-radius: 999px;
    font-weight: 900;
  }
  .confirm-delete .delete {
    border: 1px solid ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.danger};
    color: #ffffff;
  }
  .confirm-delete .keep {
    border: 1px solid ${({ theme }) => theme.colors.border};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
  }
`;
export const InfoArea = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  .date {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.88rem;
    font-weight: 700;
  }
  .status {
    padding: 4px 9px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.8rem;
    font-weight: 900;
  }
`;
export const Tag = styled.span`
  padding: 4px 9px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.surface2};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: 800;
`;
export const PriorityStyle = styled.span<{ $level: string }>`
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 900;
  background: ${({ theme, $level }) =>
    $level === 'alta'
      ? theme.colors.dangerSoft
      : $level === 'media'
        ? theme.colors.warningSoft
        : $level === 'baixa'
          ? theme.colors.successSoft
          : theme.colors.surface2};
  color: ${({ theme, $level }) =>
    $level === 'alta'
      ? theme.colors.danger
      : $level === 'media'
        ? theme.colors.warning
        : $level === 'baixa'
          ? theme.colors.success
          : theme.colors.textSecondary};
`;
export const StatePanel = styled.div<{ $tone?: 'error' | 'empty' }>`
  padding: clamp(26px, 6vw, 46px);
  display: grid;
  justify-items: center;
  gap: 12px;
  text-align: center;
  border: 1px dashed ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.borderStrong)};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.dangerSoft : theme.colors.surface2)};
  .state-icon {
    width: 58px;
    height: 58px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.primary)};
  }
  h3 {
    font-family: Fraunces, Georgia, serif;
    font-size: 1.65rem;
    line-height: 1.1;
  }
  p {
    max-width: 52ch;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  button {
    min-height: 46px;
    padding: 10px 17px;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
    font-weight: 900;
  }
`;
export const SkeletonList = styled.div`
  display: grid;
  gap: 12px;
  .skeleton {
    min-height: 96px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    background: linear-gradient(100deg, ${({ theme }) => theme.colors.surface2}, ${({ theme }) => theme.colors.surfaceStrong}, ${({ theme }) => theme.colors.surface2});
    animation: ${pulse} 1.25s ease-in-out infinite;
  }
`;
export const Feedback = styled.p<{ $tone: 'error' | 'success' }>`
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.dangerSoft : theme.colors.successSoft)};
  color: ${({ theme, $tone }) => ($tone === 'error' ? theme.colors.danger : theme.colors.success)};
  font-weight: 800;
`;
export const ReactPaginateStyle = styled(ReactPaginate)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 7px;
  margin-top: 24px;
  list-style: none;
  li {
    list-style: none;
  }
  a {
    min-width: 42px;
    min-height: 42px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 900;
    cursor: pointer;
    transition: background ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  }
  a:hover {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
  .active a {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.onPrimary};
  }
  .disabled a {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;
