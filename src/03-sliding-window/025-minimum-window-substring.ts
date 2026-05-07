/**
 * Problem: Minimum Window Substring
 * Link: https://leetcode.com/problems/minimum-window-substring/
 * Difficulty: Hard
 * Pattern: Sliding Window
 *
 * Approach:
 * Expand until the window covers all required characters, then shrink while valid.
 * Record the smallest valid window seen.
 *
 * Time Complexity: O(m + n)
 * Space Complexity: O(k)
 */
export function minWindow(s: string, t: string): string {
  if (t.length > s.length) return '';
  const needed = new Map<string, number>();
  for (const char of t) needed.set(char, (needed.get(char) ?? 0) + 1);
  const window = new Map<string, number>();
  let formed = 0;
  let left = 0;
  let bestStart = 0;
  let bestLength = Number.POSITIVE_INFINITY;
  for (let right = 0; right < s.length; right += 1) {
    const char = s[right];
    window.set(char, (window.get(char) ?? 0) + 1);
    if ((needed.get(char) ?? 0) > 0 && window.get(char) === needed.get(char)) formed += 1;
    while (formed === needed.size) {
      if (right - left + 1 < bestLength) { bestLength = right - left + 1; bestStart = left; }
      const leftChar = s[left];
      window.set(leftChar, (window.get(leftChar) ?? 0) - 1);
      if ((needed.get(leftChar) ?? 0) > 0 && (window.get(leftChar) ?? 0) < (needed.get(leftChar) ?? 0)) formed -= 1;
      left += 1;
    }
  }
  return bestLength === Number.POSITIVE_INFINITY ? '' : s.slice(bestStart, bestStart + bestLength);
}
function runTests() { console.log(minWindow('ADOBECODEBANC', 'ABC')); }
runTests();
