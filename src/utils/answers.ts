import type { ChoiceQuestion, SyllableQuestion } from "../types/content";

export function isChoiceCorrect(question: ChoiceQuestion, optionId: string): boolean {
  return question.correctOptionId === optionId;
}

/** Memeriksa susunan suku kata: urutan harus sama persis dengan data konten. */
export function isSyllableOrderCorrect(question: SyllableQuestion, selected: string[]): boolean {
  if (selected.length !== question.correctSyllables.length) return false;
  return question.correctSyllables.every((syllable, index) => selected[index] === syllable);
}

export const joinSyllables = (syllables: string[]) => syllables.join("");
