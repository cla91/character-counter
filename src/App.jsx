import { useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { GlobalStyles } from "./components/styles/Global";
import { themeDark, themeLight } from "./components/styles/Theme";
import {
  getThemeFromLocal,
  setThemeToLocal,
  getInitialTheme,
} from "./utils/handleTheme";
import Header from "./components/Header";
import Main from "./components/Main";
import { StyledContainer } from "./components/styles/Container.styled";
function App() {
  const [theme, setTheme] = useState(getInitialTheme());

  useEffect(() => {
    if (!getThemeFromLocal()) {
      setThemeToLocal(getInitialTheme());
    }
  }, []);

  return (
    <ThemeProvider theme={theme == "light" ? themeLight : themeDark}>
      <GlobalStyles />
      <StyledContainer>
        <Header theme={theme} setTheme={setTheme}></Header>
        <Main></Main>
      </StyledContainer>
    </ThemeProvider>
  );
}

export default App;
