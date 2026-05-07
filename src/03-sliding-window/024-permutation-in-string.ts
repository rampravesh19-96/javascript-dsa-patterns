/**
 * Problem: Permutation in String
 * Link: https://leetcode.com/problems/permutation-in-string/
 * Difficulty: Medium
 * Pattern: Sliding Window / Frequency Map
 *
 * Approach:
 * Compare the frequency counts of s1 with every fixed-size window in s2.
 * If all counts match, the window is a permutation.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function checkInclusion(s1: string, s2: string): boolean {
  if (s1.length > s2.length) return false;
  const target = Array(26).fill(0);
  const window = Array(26).fill(0);
  const base = 'a'.charCodeAt(0);
  for (let index = 0; index < s1.length; index += 1) {
    target[s1.charCodeAt(index) - base] += 1;
    window[s2.charCodeAt(index) - base] += 1;
  }
  const sameCounts = () => target.every((value, index) => value === window[index]);
  if (sameCounts()) return true;
  for (let right = s1.length; right < s2.length; right += 1) {
    window[s2.charCodeAt(right) - base] += 1;
    window[s2.charCodeAt(right - s1.length) - base] -= 1;
    if (sameCounts()) return true;
  }
  return false;
}
function runTests() { console.log(checkInclusion('ab', 'eidbaooo')); }
runTests();
