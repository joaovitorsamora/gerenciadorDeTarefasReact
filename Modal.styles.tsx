import styled from 'styled-components';
export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: end center;
  padding: 12px;
  background: rgba(12, 18, 15, 0.58);
  backdrop-filter: blur(8px);
  @media (min-width: 640px) {
    place-items: center;
    padding: 24px;
  }
`;
export const ModalContainer = styled.form`
  width: min(100%, 520px);
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: clamp(22px, 5vw, 34px);
  display: grid;
  gap: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadow.lg};
  .modal-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 18px;
  }
  .eyebrow {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.76rem;
    font-weight: 900;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }
  h2 {
    margin-top: 6px;
    font-family: Fraunces, Georgia, serif;
    font-size: 2rem;
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  .close {
    width: 42px;
    height: 42px;
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
  .field {
    display: grid;
    gap: 7px;
  }
  .grid {
    display: grid;
    gap: 14px;
  }
  label {
    font-size: 0.9rem;
    font-weight: 900;
  }
  input,
  select {
    width: 100%;
    min-height: 50px;
    padding: 12px 14px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
    outline: none;
  }
  input:focus,
  select:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
  .feedback {
    padding: 12px 14px;
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.danger};
    font-weight: 800;
  }
  .actions {
    display: grid;
    gap: 10px;
  }
  @media (min-width: 560px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .actions {
      grid-template-columns: 1fr auto;
    }
  }
`;
export const SaveButton = styled.button`
  min-height: 50px;
  padding: 12px 18px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-weight: 900;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;
export const CancelButton = styled.button`
  min-height: 50px;
  padding: 12px 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 900;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
`;
