/**
 * Performs an in-place-style shuffle on a shallow copy of the array.
 * Fisher-Yates shuffle algorithm has O(N) complexity and guarantees uniform randomness.
 */
export function fisherYates<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}
