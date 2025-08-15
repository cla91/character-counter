import { useState } from "react";
import { StyledLetterDensity } from "./styles/LetterDensity.styled";
import { StyledLetterLi, StyledProgressBar } from "./styles/Letter.styled";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";

export default function LetterDensity({ letterDensity }) {
  const [showMore, setShowMore] = useState(false);
  const arrayLength = letterDensity.length;
  return (
    <StyledLetterDensity>
      <h2>Letter Density</h2>
      {arrayLength == 0 && (
        <p>No characters found. Start typing to see letter density.</p>
      )}
      {arrayLength > 0 && (
        <ul>
          {letterDensity.map((letter, index) => {
            if (!showMore && index >= 5) return;
            return (
              <StyledLetterLi key={letter.char}>
                <span>{letter.char}</span>
                <StyledProgressBar
                  $percentage={letter.percentage}
                ></StyledProgressBar>
                <span>
                  {letter.count} ({letter.percentage}%)
                </span>
              </StyledLetterLi>
            );
          })}
        </ul>
      )}
      {arrayLength > 5 && (
        <button onClick={() => setShowMore(!showMore)}>
          {showMore ? "See Less" : "See More"}
          {showMore ? (
            <FontAwesomeIcon icon={faAngleUp} />
          ) : (
            <FontAwesomeIcon icon={faAngleDown} />
          )}
        </button>
      )}
    </StyledLetterDensity>
  );
}
