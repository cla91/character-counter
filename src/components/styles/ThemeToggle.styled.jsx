import styled from "styled-components";

export const StyledThemeToggle = styled.button`
  height: 100%;
  aspect-ratio: 1/1;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 20%;
  padding: 0.5rem;
  background-color: ${({ theme }) => theme.switchBgColor};
  img {
    width: 100%;
  }
`;
