import { StyledForm } from "./styles/Form.styled";
import { iconInfo } from "../utils/images";

export default function Form({ formData, dispatch, readingTime }) {
  let errorClass = formData.errors.text ? "error" : "";
  return (
    <StyledForm onSubmit={(e) => e.preventDefault()} noValidate>
      <textarea
        className={errorClass}
        name="text"
        value={formData.text}
        onChange={(e) =>
          dispatch({ type: "update_text", text: e.target.value })
        }
        placeholder="Start typing here... (or paste your text)"
      ></textarea>
      {formData.errors.text && (
        <p className="error-message" aria-live="polite">
          <img src={iconInfo} />
          <span>
            Limit reached! Your text exceeds {formData.numberOfCharacter}{" "}
            characters.
          </span>
          <span>
            {formData.text.length}/{formData.numberOfCharacter}
          </span>
        </p>
      )}

      <div>
        <label>
          Exclude spaces
          <input
            name="excludeSpaces"
            checked={formData.excludeSpaces}
            onChange={(e) =>
              dispatch({
                type: "toggle_excludeSpaces",
                isChecked: e.target.checked,
              })
            }
            type="checkbox"
            aria-checked="false"
          />
        </label>

        <label>
          Set Character Limit{" "}
          <input
            name="setCharacterLimit"
            checked={formData.setCharacterLimit}
            onChange={(e) =>
              dispatch({
                type: "toggle_setCharacterLimit",
                isChecked: e.target.checked,
              })
            }
            type="checkbox"
            aria-checked="false"
          />
        </label>
        {formData.setCharacterLimit && (
          <label>
            <input
              name="numberOfCharacter"
              value={formData.numberOfCharacter}
              onChange={(e) =>
                dispatch({
                  type: "update_numberOfCharacter",
                  number: e.target.value,
                })
              }
              type="text"
              aria-label="Input number of character"
              pattern="[0-9]"
              size={String(formData.numberOfCharacter).length || 1}
            />
          </label>
        )}

        <p className="reading-time">
          Approx. reading time: &lt;<span>{readingTime}</span> minutes
        </p>
      </div>
    </StyledForm>
  );
}
