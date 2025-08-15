import styled from "styled-components";
import { patternChara, patternSentence, patternWord } from "../../utils/images";

export const StyledCategories = styled.section`
  //screen reader only
  h2 {
    clip: rect(1px, 1px, 1px, 1px);
    clip-path: inset(50%);
    height: 1px;
    width: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
  }
  ul {
    display: flex;
    flex-direction: column;
    gap: 1.6rem;
    @media screen and (min-width: 48rem) {
      flex-direction: row;
    }
  }
`;
export const StyledCategory = styled.li`
  color: var(--neutral-900);
  padding-inline: 2rem;
  padding-block: 2rem;
  display: flex;
  flex-direction: column;
  align-items: space-between;
  gap: 0.8rem;
  border-radius: 1.2rem;
  min-height: 13rem;
  @media screen and (min-width: 48rem) {
    padding-inline: 1.2rem;
    flex: 1 1 0rem;
    min-height: 15rem;
  }
  @media screen and (min-width: 64rem) {
    padding-inline: 1.6rem;
  }

  background: ${({ $category }) => {
    switch ($category) {
      case "total-character":
        return `var(--purple-400) url("${patternChara}")`;
      case "word-count":
        return `var(--yellow-500) url("${patternWord}")`;
      case "sentence-count":
        return `var(--orange-500) url("${patternSentence}")`;
    }
  }};
  background-position: center right -6rem;
  background-size: contain;
  background-repeat: no-repeat;
  color: var(--neutral-900);
  padding-inline: 2rem;
  padding-block: 2rem;
  display: flex;
  flex-direction: column;
  align-items: space-between;
  gap: 0.8rem;
  border-radius: 1.2rem;
  min-height: 13rem;
  @media screen and (min-width: 48rem) {
    padding-inline: 1.2rem;
    flex: 1 1 0rem;
    min-height: 15rem;
  }
  @media screen and (min-width: 64rem) {
    padding-inline: 1.6rem;
  }
  p:first-child {
    font-size: 4rem;
    line-height: 1;
    letter-spacing: -0.1rem;
    font-weight: 700;
    @media screen and (min-width: 48rem) {
      font-size: 6.4rem;
      line-height: 1;
      letter-spacing: -0.1rem;
      font-weight: 700;
    }
  }
  p span {
    font-size: 1.6rem;
    line-height: 1.3;
    letter-spacing: -0.06rem;
    font-weight: 400;
  }
`;
