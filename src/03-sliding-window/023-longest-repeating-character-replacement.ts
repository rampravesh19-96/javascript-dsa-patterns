/**
 * Problem: Longest Repeating Character Replacement
 * Link: https://leetcode.com/problems/longest-repeating-character-replacement/
 * Difficulty: Medium
 * Pattern: Sliding Window
 *
 * Approach:
 * Keep the highest single-character frequency inside the window.
 * Shrink only when replacements needed become greater than k.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function characterReplacement(s: string, k: number): number {
  const counts = new Map<string, number>();
  let left = 0;
  let maxFrequency = 0;
  let best = 0;
  for (let right = 0; right < s.length; right += 1) {
    const count = (counts.get(s[right]) ?? 0) + 1;
    counts.set(s[right], count);
    maxFrequency = Math.max(maxFrequency, count);
    while (right - left + 1 - maxFrequency > k) {
      counts.set(s[left], (counts.get(s[left]) ?? 0) - 1);
      left += 1;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
function runTests() { console.log(characterReplacement('AABABBA', 1)); }
runTests();
