import styled from 'styled-components';
export const Header = styled.header`
  padding: clamp(22px, 4vw, 36px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  background:
    linear-gradient(135deg, ${({ theme }) => theme.colors.primarySoft}, transparent 62%),
    ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
`;
export const Heading = styled.div`
  display: grid;
  gap: 24px;
  .eyebrow {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }
  h1 {
    max-width: 13ch;
    margin-top: 10px;
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(2.5rem, 7vw, 4.8rem);
    line-height: 0.98;
    letter-spacing: -0.045em;
  }
  .lead {
    max-width: 58ch;
    margin-top: 14px;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
  @media (min-width: 900px) {
    grid-template-columns: minmax(0, 1.25fr) minmax(300px, 0.75fr);
    align-items: end;
  }
`;
export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  .stat {
    min-width: 0;
    padding: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
  }
  .stat strong {
    display: block;
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(1.8rem, 5vw, 2.6rem);
    line-height: 1;
  }
  .stat span {
    display: block;
    margin-top: 7px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.84rem;
    font-weight: 800;
  }
  .progress {
    grid-column: 1 / -1;
    padding: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
  }
  .progress-head {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.88rem;
    font-weight: 800;
  }
  .bar {
    height: 10px;
    margin-top: 10px;
    overflow: hidden;
    border-radius: 999px;
    background: ${({ theme }) => theme.colors.surfaceStrong};
  }
  .bar i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: ${({ theme }) => theme.colors.primary};
    transition: width 420ms ease;
  }
`;
export const OptionsContainer = styled.div`
  display: grid;
  gap: 12px;
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
export const Group = styled.div`
  display: grid;
  gap: 7px;
  label {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.86rem;
    font-weight: 900;
  }
  select {
    width: 100%;
    min-height: 48px;
    padding: 11px 13px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
    outline: none;
  }
  select:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primarySoft};
  }
`;
