import styled from 'styled-components';
export const FormContainer = styled.form`
  padding: clamp(20px, 4vw, 30px);
  display: grid;
  gap: 18px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  .form-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  h2 {
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(1.7rem, 4vw, 2.3rem);
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  .form-head p {
    max-width: 48ch;
    margin-top: 7px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  .badge {
    padding: 7px 11px;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.accent};
    font-size: 0.82rem;
    font-weight: 900;
  }
  .feedback {
    padding: 12px 14px;
    border-radius: ${({ theme }) => theme.radius.sm};
    font-weight: 800;
  }
  .feedback.error {
    background: ${({ theme }) => theme.colors.dangerSoft};
    color: ${({ theme }) => theme.colors.danger};
  }
  .feedback.success {
    background: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.success};
  }
`;
export const FieldGroup = styled.div`
  display: grid;
  gap: 7px;
  label {
    font-size: 0.9rem;
    font-weight: 900;
  }
  .hint {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.84rem;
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
    transition: border-color ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition};
  }
  input::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  input:focus,
  select:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
`;
export const Grid = styled.div`
  display: grid;
  gap: 14px;
  @media (min-width: 700px) {
    grid-template-columns: minmax(180px, 0.7fr) minmax(0, 1.3fr);
  }
`;
export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;
export const SubmitButton = styled.button`
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 20px;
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
export const ResetButton = styled.button`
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
