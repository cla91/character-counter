import { StyledMain } from "./styles/Main.styled";
import Form from "./Form";
import ResultsDiv from "./ResultsDiv";
import formReducer from "./FormReducer";
import { useMemo, useReducer } from "react";
import {
  wordCalculator,
  charactersCalculator,
  sentenceCalculator,
  readingTimeCalculator,
  letterDensityCalculator,
} from "../utils/calculators";

const initialState = {
  text: "",
  excludeSpaces: false,
  setCharacterLimit: false,
  numberOfCharacter: 300,
  errors: {
    text: false,
  },
};

export default function Main() {
  const [formData, dispatch] = useReducer(formReducer, initialState);
  const { text, excludeSpaces } = formData;
  const isError = formData.errors.text;

  const results = useMemo(() => {
    if (isError || text.length == 0) {
      return {
        totalCharacters: 0,
        wordCount: 0,
        sentenceCount: 0,
        readingTime: 0,
        letterDensity: [],
      };
    }
    const totalCharacters = charactersCalculator(text, excludeSpaces);
    const wordCount = wordCalculator(text);
    const sentenceCount = sentenceCalculator(text);
    const readingTime = readingTimeCalculator(wordCount);
    const letterDensity = letterDensityCalculator(text);
    return {
      totalCharacters,
      wordCount,
      sentenceCount,
      readingTime,
      letterDensity,
    };
  }, [text, excludeSpaces, isError]);
  return (
    <StyledMain>
      <h1>Analyze your text in real-time.</h1>
      <Form
        formData={formData}
        dispatch={dispatch}
        readingTime={results.readingTime}
      ></Form>
      <ResultsDiv {...results} excludeSpaces={excludeSpaces}></ResultsDiv>
    </StyledMain>
  );
}
