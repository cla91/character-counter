//return errors obj
export default function textLengthValidation(text, number) {
  return text.length > number ? { text: true } : { text: false };
}
