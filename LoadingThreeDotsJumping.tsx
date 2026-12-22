import styled, { keyframes } from 'styled-components';
const bounce = keyframes`
  0%, 100% { transform: translateY(0); opacity: 0.45; }
  50% { transform: translateY(-9px); opacity: 1; }
`;
const Wrap = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 700;
`;
const Dots = styled.span`
  display: inline-flex;
  gap: 6px;
  i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    animation: ${bounce} 900ms ease-in-out infinite;
  }
  i:nth-child(2) {
    animation-delay: 120ms;
  }
  i:nth-child(3) {
    animation-delay: 240ms;
  }
`;
interface LoadingProps {
  label?: string;
}
function LoadingThreeDotsJumping({ label = 'Carregando' }: LoadingProps) {
  return (
    <Wrap role="status" aria-live="polite">
      <Dots aria-hidden="true">
        <i />
        <i />
        <i />
      </Dots>
      <span>{label}</span>
    </Wrap>
  );
}
export default LoadingThreeDotsJumping;
