/**
 * Problem: Longest Substring Without Repeating Characters
 * Link: https://leetcode.com/problems/longest-substring-without-repeating-characters/
 * Difficulty: Medium
 * Pattern: Sliding Window / Hash Set
 *
 * Approach:
 * Expand the right edge and shrink from the left until all characters are unique.
 * A set represents the current window contents.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(k)
 */
export function lengthOfLongestSubstring(s: string): number {
  const window = new Set<string>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right += 1) {
    while (window.has(s[right])) {
      window.delete(s[left]);
      left += 1;
    }
    window.add(s[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
function runTests() { console.log(lengthOfLongestSubstring('abcabcbb')); }
runTests();
