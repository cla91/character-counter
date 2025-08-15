import Categories from "./Categories";
import LetterDensity from "./LetterDensity";
import { StyledResultsDiv } from "./styles/ResultsDiv.styled";
export default function ResultsDiv({
  totalCharacters,
  wordCount,
  sentenceCount,
  letterDensity,
  excludeSpaces,
}) {
  return (
    <StyledResultsDiv aria-live="polite">
      <Categories
        excludeSpaces={excludeSpaces}
        totalCharacters={totalCharacters}
        wordCount={wordCount}
        sentenceCount={sentenceCount}
      ></Categories>
      <LetterDensity letterDensity={letterDensity}></LetterDensity>
    </StyledResultsDiv>
  );
}
