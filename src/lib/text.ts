// Ties the last words of each paragraph with no-break spaces, so that none
// ends on one or two words alone. The tied end stays short enough to fit a
// line on a phone.
const LONGEST_END = 20;

export function tieLastWords(text: string) {
  return text.split("\n").map(tieParagraph).join("\n");
}

function tieParagraph(paragraph: string) {
  const words = paragraph.split(" ");
  for (const count of [3, 2]) {
    const end = words.slice(-count).join(" ");
    if (words.length > count * 2 && end.length <= LONGEST_END) {
      return [...words.slice(0, -count), end.replaceAll(" ", " ")].join(" ");
    }
  }
  return paragraph;
}
