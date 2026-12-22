import styled from 'styled-components';
export const LoginButton = styled.button`
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: 999px;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
  transition: background ${({ theme }) => theme.transition}, border-color ${({ theme }) => theme.transition};
  &:hover {
    background: ${({ theme }) => theme.colors.surface2};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;
export const RegisterButton = styled.button`
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-weight: 800;
  transition: background ${({ theme }) => theme.transition}, transform ${({ theme }) => theme.transition};
  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
    transform: translateY(-1px);
  }
  @media (max-width: 430px) {
    padding-inline: 12px;
  }
`;
export const UserContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  .identity {
    display: none;
    min-width: 0;
    text-align: right;
  }
  .identity strong,
  .identity span {
    display: block;
    max-width: 170px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .identity strong {
    font-size: 0.92rem;
    line-height: 1.2;
  }
  .identity span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.78rem;
  }
  .avatar {
    width: 42px;
    height: 42px;
    flex: 0 0 auto;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 900;
  }
  .logout {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
  .logout:hover {
    color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.dangerSoft};
  }
  @media (min-width: 640px) {
    .identity {
      display: block;
    }
  }
`;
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
export const Modal = styled.form`
  width: min(100%, 440px);
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: clamp(22px, 5vw, 34px);
  display: flex;
  flex-direction: column;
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
  .intro {
    margin-top: 8px;
    color: ${({ theme }) => theme.colors.textSecondary};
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
  label {
    font-size: 0.9rem;
    font-weight: 800;
  }
  input {
    width: 100%;
    min-height: 50px;
    padding: 12px 14px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
    outline: none;
    transition: border-color ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition};
  }
  input:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
  .feedback {
    padding: 12px 14px;
    border-radius: ${({ theme }) => theme.radius.sm};
    font-weight: 700;
  }
  .feedback.error {
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.danger};
  }
  .feedback.success {
    background: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.success};
  }
  .actions {
    display: grid;
    gap: 10px;
    margin-top: 4px;
  }
  @media (min-width: 520px) {
    .actions {
      grid-template-columns: 1fr auto;
    }
  }
`;
export const SubmitButton = styled.button`
  min-height: 50px;
  padding: 12px 18px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-weight: 900;
  transition: background ${({ theme }) => theme.transition}, transform ${({ theme }) => theme.transition};
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryHover};
    transform: translateY(-1px);
  }
`;
export const CancelButton = styled.button`
  min-height: 50px;
  padding: 12px 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  background: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 800;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.surface2};
    color: ${({ theme }) => theme.colors.text};
  }
`;
