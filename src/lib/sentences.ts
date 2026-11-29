// Splits a paragraph after its first sentence, so that one sentence can
// carry the scroll reveal (the page's key line) and the rest stays plain.
const FIRST_SENTENCE = /^(.+?[.!?])\s+([\s\S]*)$/;

export function firstSentence(text: string): string {
  return text.match(FIRST_SENTENCE)?.[1] ?? text;
}

export function afterFirstSentence(text: string): string {
  return text.match(FIRST_SENTENCE)?.[2] ?? "";
}
