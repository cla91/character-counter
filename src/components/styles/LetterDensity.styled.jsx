import styled from "styled-components";

export const StyledLetterDensity = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: flex-start;
  ul {
    display: grid;
    grid-template-rows: auto;
    grid-template-columns: auto 1fr auto;
    gap: 1.2rem;
    width: 100%;
  }
  button {
    appearance: none;
    font-size: inherit;
    font-family: inherit;
    color: inherit;
    border: none;
    background-color: transparent;
    cursor: pointer;
    display: flex;
    gap: 0.8rem;
    align-items: center;
    border-radius: 0.8rem;
  }
`;
