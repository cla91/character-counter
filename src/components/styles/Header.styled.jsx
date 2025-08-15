import styled from "styled-components";

export const StyledHeader = styled.header`
  margin-block: 1.6rem;
  @media screen and (min-width: 48rem) {
    margin-block-start: clamp(1.6rem, -0.229rem + 2.381vw, 3.2rem);
  }
  @media screen and (min-width: 64rem) {
    margin-block-end: 0rem;
  }

  display: flex;
  justify-content: space-between;
  height: clamp(3rem, 2.046rem + 2.545vw, 4rem);
`;
export const Logo = styled.img`
  width: auto;
  height: 100%;
`;
