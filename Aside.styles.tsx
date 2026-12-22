import styled from 'styled-components';
export const AsideContainer = styled.aside`
  height: 100%;
`;
export const AsideGroup = styled.div`
  display: grid;
  gap: 14px;
  @media (min-width: 720px) and (max-width: 1023px) {
    grid-template-columns: minmax(220px, 0.8fr) minmax(0, 1.4fr);
    align-items: start;
  }
  @media (min-width: 1024px) {
    position: sticky;
    top: 112px;
  }
`;
