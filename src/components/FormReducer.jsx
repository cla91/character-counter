import textLengthValidation from "../utils/validator";

export default function formReducer(formData, action) {
  switch (action.type) {
    case "update_text": {
      if (formData.setCharacterLimit) {
        return {
          ...formData,
          text: action.text,
          errors: textLengthValidation(action.text, formData.numberOfCharacter),
        };
      }
      return {
        ...formData,
        errors: { text: false },
        text: action.text,
      };
    }
    case "toggle_excludeSpaces": {
      return {
        ...formData,
        errors: { ...formData.errors },
        excludeSpaces: action.isChecked,
      };
    }
    case "toggle_setCharacterLimit": {
      if (action.isChecked) {
        return {
          ...formData,
          errors: textLengthValidation(
            formData.text,
            formData.numberOfCharacter
          ),
          setCharacterLimit: action.isChecked,
        };
      }
      return {
        ...formData,
        errors: { text: false },
        setCharacterLimit: action.isChecked,
      };
    }
    case "update_numberOfCharacter": {
      const number = Number(action.number.replace(/[^0-9]/g, ""));
      return {
        ...formData,
        errors: textLengthValidation(formData.text, number),
        numberOfCharacter: number,
      };
    }
    default:
      return formData;
  }
}
