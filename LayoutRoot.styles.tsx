import styled from 'styled-components';
export const SkipLink = styled.a`
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 1200;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-weight: 800;
  transform: translateY(-160%);
  transition: transform ${({ theme }) => theme.transition};
  &:focus {
    transform: translateY(0);
  }
`;
export const AppGrid = styled.div`
  width: min(1440px, 100%);
  min-height: 100vh;
  margin: 0 auto;
  padding: 14px;
  display: grid;
  grid-template-areas:
    'header'
    'aside'
    'section'
    'footer';
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto 1fr auto;
  gap: 14px;
  @media (min-width: 640px) {
    padding: 22px;
    gap: 18px;
  }
  @media (min-width: 1024px) {
    padding: 28px;
    grid-template-areas:
      'header header'
      'aside section'
      'footer footer';
    grid-template-columns: 300px minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    gap: 22px;
  }
`;
export const HeaderArea = styled.div`
  grid-area: header;
  min-width: 0;
`;
export const AsideArea = styled.div`
  grid-area: aside;
  min-width: 0;
`;
export const SectionArea = styled.main`
  grid-area: section;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;
export const FooterArea = styled.div`
  grid-area: footer;
  min-width: 0;
`;
export const SessionState = styled.section`
  width: min(680px, calc(100% - 32px));
  min-height: min(520px, calc(100vh - 32px));
  margin: 16px auto;
  padding: clamp(28px, 7vw, 64px);
  display: grid;
  place-items: center;
  align-content: center;
  gap: 18px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.md};
  h1 {
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(2.2rem, 8vw, 4rem);
    line-height: 1;
    letter-spacing: -0.035em;
  }
  p {
    max-width: 44ch;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;
export const WelcomePanel = styled.section`
  padding: clamp(24px, 5vw, 52px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.xl};
  background:
    linear-gradient(135deg, ${({ theme }) => theme.colors.primarySoft}, transparent 58%),
    ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadow.sm};
  overflow: hidden;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    width: 280px;
    height: 280px;
    right: -110px;
    bottom: -150px;
    border: 42px solid ${({ theme }) => theme.colors.accentSoft};
    border-radius: 50%;
    pointer-events: none;
  }
  .eyebrow {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }
  h1 {
    max-width: 12ch;
    margin-top: 14px;
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(2.7rem, 9vw, 5.8rem);
    line-height: 0.96;
    letter-spacing: -0.045em;
  }
  .lead {
    max-width: 58ch;
    margin-top: 20px;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: clamp(1rem, 2vw, 1.15rem);
  }
  .features {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 12px;
    margin-top: 34px;
  }
  .feature {
    padding: 18px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radius.md};
    background: ${({ theme }) => theme.colors.surface};
  }
  .feature strong {
    display: block;
    margin-bottom: 5px;
  }
  .feature span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.94rem;
  }
  @media (min-width: 760px) {
    .features {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
`;
