import styled from "styled-components";

export const StyledMain = styled.main`
  display: flex;
  flex-direction: column;
  gap: 4rem;
  @media screen and (min-width: 48rem) {
    gap: clamp(4rem, 3.086rem + 1.19vw, 4.8rem);
  }
  h1 {
    align-self: center;
    max-width: 11ch;
    text-align: center;
  }
`;
