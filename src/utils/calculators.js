export function readingTimeCalculator(numOfWords) {
  const WORD_PER_MINUTE = 200;
  return Math.ceil(numOfWords / WORD_PER_MINUTE);
}
export function charactersCalculator(text, excludeSpaces) {
  if (excludeSpaces) return text.replace(/\s/g, "").length;
  return text.trim().length;
}

export function wordCalculator(text) {
  return text.split(/\s+/).filter(Boolean).length;
}
export function sentenceCalculator(text) {
  let cleanedText = text.trim();
  if (cleanedText === "") return 0;
  const terminators = ["?", "!", "."];

  if (
    cleanedText.length > 0 &&
    !terminators.includes(cleanedText[cleanedText.length - 1])
  )
    cleanedText += ".";

  const matches = cleanedText.match(/[\w|\)][.?!](\s|$)/g);
  return matches ? matches.length : 0;
}
export function letterDensityCalculator(text) {
  let cleanText = text
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .split("");
  let set = new Set(cleanText);
  let array = Array.from(set, (char) => {
    return {
      char,
      count: 0,
      percentage: 0,
    };
  });
  array = array
    .map((letter) => {
      let calculatedCount = cleanText.filter(
        (item) => item == letter.char
      ).length;
      let calculatedPercentage = calculatePercentage(
        calculatedCount,
        cleanText.length
      );
      return {
        ...letter,
        count: calculatedCount,
        percentage: calculatedPercentage,
      };
    })
    .sort((a, b) => b.percentage - a.percentage);
  return array;
}

function calculatePercentage(num, length) {
  return ((num * 100) / length).toFixed(2);
}
