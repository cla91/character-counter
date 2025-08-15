# Frontend Mentor - Character counter solution

This is a solution to the [Character counter challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/character-counter-znSgeWs_i6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Analyze the character, word, and sentence counts for their text
- Exclude/Include spaces in their character count
- Set a character limit
- Receive a warning message if their text exceeds their character limit
- See the approximate reading time of their text
- Analyze the letter density of their text
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./Screenshot-mobile.png)
![](./Screenshot-mobile-error.png)

### Links

- Solution URL: [Solution URL](https://www.frontendmentor.io/solutions/usereducer-usememo-styled-component-with-a-bit-of-animation-v4dmFBm9Bx)
- Live Site URL: [Live site URL](https://cla91-character-counter.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Styled Components](https://styled-components.com/) - For styles

### What I learned

This project was a fantastic opportunity to deepen my understanding of React's more advanced hooks, specifically useReducer and useMemo.
I used useReducer to manage the application's state, which included the text input, settings like the character limit, and any validation errors. This approach made the state logic more predictable and centralized, especially as the number of settings grew. It was a clean way to handle different actions (e.g., updating text, toggling a setting) with a single dispatch function.
JavaScript

```jsx
const [formData, dispatch] = useReducer(formReducer, initialState);
```

To ensure the application remained performant, I implemented useMemo to cache the results of the text analysis. The various calculations (character count, word count, reading time, etc.) can be computationally intensive, so useMemo prevents these calculations from running on every single re-render. They only re-calculate when the text or excludeSpaces values actually change.
JavaScript

```jsx
const results = useMemo(() => {
  // ... calculations
  return {
    // ... calculated values
  };
}, [text, excludeSpaces, isError]);
```

This combination of useReducer for predictable state management and useMemo for performance optimization was a key learning outcome from this project. It helped me build a more efficient and scalable application.

### Continued development

For future projects, I want to continue refining my skills in a few key areas:

- Performance optimization: For larger text inputs, I'd like to explore techniques like debouncing the input to prevent a new state update on every single keystroke.
- Accessibility: I want to go deeper into ARIA attributes and best practices to ensure the app is fully accessible to users with assistive technologies.

## Author

- Website - [Claudia Cantiani](https://cla91.github.io/)
- Frontend Mentor - [@cla91](https://www.frontendmentor.io/profile/cla91)
- Github - [@cla91](https://github.com/cla91)
