import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
    :root {
        --neutral-900: hsl(233, 18%, 9%);
        --neutral-800: hsl(235, 14%, 15%);
        --neutral-700: hsl(235, 13%, 19%);
        --neutral-600: hsl(234, 14%, 29%);
        --neutral-200: hsl(240, 26%, 92%);
        --neutral-100: hsl(240, 24%, 96%);
        --neutral-000: hsl(0, 0%, 100%);
        --purple-400: hsl(274, 90%, 80%);
        --purple-500: hsl(274, 90%, 73%);
        --yellow-500: hsl(37, 100%, 50%);
        --orange-500: hsl(15, 99%, 67%);
        --orange-800: hsl(15, 99%, 43%);
        --font-family: "DM Sans", sans-serif; /* 400, 600 semibold, 700 */
    }
    *,
    *::after,
    *::before {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }
    *:focus {
        outline: none;
    border: 1px solid var(--neutral-200);
    box-shadow: 0px 0px 0px 2px var(--neutral-000), 0px 0px 0px 4px var(--purple-400);

    }
    html {
        font-size: 62.5%;
        height: 100%;
    }
    body {
        min-height: 100%;
        background: url(${({ theme }) => theme.bodyBgImg});
        font-family: var(--font-family);
        color: ${({ theme }) => theme.textColor};
        background-position: top center;
        background-attachment: fixed;
        background-size: cover;
        font-size: 2rem;
        line-height: 1.4;
        letter-spacing: -0.06rem;
        font-weight: 400;
        transition: background-color 0.5s ease, color 0.5s ease;
    }
    img {
        display: block;
        max-width: fit-content;
    }
    h1{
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
    h2 {
        font-size: 2.4rem;
        line-height: 1.3;
        letter-spacing: -0.1rem;
        font-weight: 600;
    }
    ul {
        list-style: none;
    }
`;
