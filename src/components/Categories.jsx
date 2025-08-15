import { StyledCategories, StyledCategory } from "./styles/Categories.styled";
import formatter from "../utils/formatter";

export default function Categories({
  totalCharacters,
  wordCount,
  sentenceCount,
  excludeSpaces,
}) {
  return (
    <StyledCategories>
      <h2>Results Categories</h2>
      <ul>
        <StyledCategory $category="total-character">
          <p>{formatter(totalCharacters)}</p>
          <p>Total Characters {excludeSpaces && <span>(no space)</span>}</p>
        </StyledCategory>
        <StyledCategory $category="word-count">
          <p>{formatter(wordCount)}</p>
          <p>Word Count</p>
        </StyledCategory>
        <StyledCategory $category="sentence-count">
          <p>{formatter(sentenceCount)}</p>
          <p>Sentence Count</p>
        </StyledCategory>
      </ul>
    </StyledCategories>
  );
}
