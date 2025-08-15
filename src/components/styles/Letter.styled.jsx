import styled from "styled-components";

export const StyledLetterLi = styled.li`
  display: grid;
  grid-template-columns: subgrid;
  grid-column: span 3;
  gap: 1.4rem;
  align-items: center;
  span:last-child {
    justify-self: end;
  }
`;
export const StyledProgressBar = styled.span`
  background-color: ${({ theme }) => theme.progressBarBgColor};
  height: 1.2rem;
  border-radius: 999px;
  overflow: hidden;
  &::after {
    content: "";
    background-color: var(--purple-400);
    width: ${({ $percentage }) => $percentage}%;
    height: 1.2rem;
    display: block;
    position: relative;
    border-radius: 999px;
    transition: width 0.3s ease-out;
  }
`;
