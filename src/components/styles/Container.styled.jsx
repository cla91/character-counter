import styled from "styled-components";

export const StyledContainer = styled.div`
  padding-inline: clamp(1.6rem, 0.073rem + 4.071vw, 3.2rem);
  padding-block-end: clamp(3.2rem, 0.147rem + 8.142vw, 6.4rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4rem;
  @media screen and (min-width: 48rem) {
    gap: clamp(4rem, 3.086rem + 1.19vw, 4.8rem);
    padding-inline: clamp(3.2rem, -6.4rem + 13vw, 6.4rem);
  }
  @media screen and (min-width: 64rem) {
    max-width: calc(99rem + 6.4rem + 6.4rem);
    margin-inline: auto;
  }
`;
