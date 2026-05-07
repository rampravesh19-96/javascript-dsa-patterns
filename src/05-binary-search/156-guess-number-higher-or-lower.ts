/**
 * Problem: Guess Number Higher or Lower
 * Link: https://leetcode.com/problems/guess-number-higher-or-lower/
 * Difficulty: Easy
 * Pattern: Binary Search
 *
 * Approach:
 * Binary search the hidden number using the provided feedback function.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function guessNumber(n: number, guess: (value: number) => -1 | 0 | 1): number {
  let left = 1;
  let right = n;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const result = guess(mid);
    if (result === 0) return mid;
    if (result === 1) left = mid + 1; else right = mid - 1;
  }
  return -1;
}
function runTests(){ const pick = 6; console.log(guessNumber(10, value => value === pick ? 0 : value < pick ? 1 : -1)); }
runTests();
