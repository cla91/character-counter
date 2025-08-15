import styled from "styled-components";
import { iconCheck } from "../../utils/images";
export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  textarea {
    resize: none;
    height: 20rem;
    background-color: ${({ theme }) => theme.textAreaBgColor};
    color: ${({ theme }) => theme.textAreaTextColor};
    border: 0.2rem solid ${({ theme }) => theme.textAreaBorderColor};
    border-radius: 1.2rem;
    font-family: inherit;
    padding: 1.2rem;
    font-size: 2rem;
    line-height: 1.4;
    letter-spacing: -0.06rem;
    font-weight: 400;
    cursor: pointer;

    &::placeholder {
      color: ${({ theme }) => theme.textAreaTextColor};
    }
    &:hover {
      background-color: ${({ theme }) => theme.textAreaBgColorHover};
      border-color: ${({ theme }) => theme.textAreaBorderColorHover};
    }
    &:focus {
      border: 1px solid ${({ theme }) => theme.textAreaBorderColorFocus};
      box-shadow: 0px 0px 8px ${({ theme }) => theme.textAreaBorderColorFocus};
    }
    @media screen and (min-width: 48rem) {
      padding: 2rem;
    }
    &.error {
      border: 1px solid ${({ theme }) => theme.errorColor};
      box-shadow: 0px 0px 8px ${({ theme }) => theme.errorColor};
    }
  }

  div {
    font-size: 1.6rem;
    line-height: 1.3;
    letter-spacing: -0.06rem;
    font-weight: 400;
    display: flex;
    flex-direction: column;
    row-gap: 1.2rem;
    column-gap: 2.4rem;
    align-items: flex-start;

    @media screen and (min-width: 48rem) {
      flex-direction: row;
      align-items: center;
      .reading-time {
        margin-inline-start: auto;
      }
    }
  }
  label {
    display: grid;
    grid-template-columns: 1.6rem auto;
    gap: 1rem;
    align-items: center;
    cursor: pointer;
    input[type="checkbox"] {
      appearance: none;
      border: 0.1rem solid ${({ theme }) => theme.checkboxBorderColor};
      border-radius: 0.4rem;
      aspect-ratio: 1/1;
      cursor: pointer;

      &:checked {
        content: url(" ${iconCheck} ");
        background-color: ${({ theme }) => theme.checkboxBgColor};
        border: 0.1rem solid ${({ theme }) => theme.checkboxBgColor};
        width: 100%;
        aspect-ratio: 1/1;
        cursor: pointer;
        &:hover {
          background-color: ${({ theme }) => theme.checkboxBgColorHover};
          border: 0.1rem solid ${({ theme }) => theme.checkboxBgColorHover};
        }
      }
      &:hover {
        border-color: ${({ theme }) => theme.checkboxBorderColorHover};
      }
    }
    input {
      order: -1;
    }
  }
  label:has(input[name="numberOfCharacter"]) {
    display: block;
  }
  input[name="numberOfCharacter"] {
    padding-inline: 1.2rem;
    padding-block: 0.4rem;
    border: 0.1rem solid ${({ theme }) => theme.checkboxBorderColor};
    border-radius: 0.6rem;
    text-align: center;
    cursor: pointer;
    background-color: transparent;
    color: inherit;
    &:hover {
      border-color: ${({ theme }) => theme.checkboxBorderColorHover};
    }
  }
  .error-message {
    display: flex;
    color: ${({ theme }) => theme.errorColor};
    font-size: 1.6rem;
    line-height: 1.3;
    gap: 0.8rem;
  }
`;
