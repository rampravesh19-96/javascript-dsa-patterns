/**
 * Problem: Valid Anagram
 * Link: https://leetcode.com/problems/valid-anagram/
 * Difficulty: Easy
 * Pattern: Hash Map
 *
 * Approach:
 * Count characters from the first string and decrement using the second.
 * Any missing count means the strings are not anagrams.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(k)
 */
export function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) {
    return false;
  }
  const counts = new Map<string, number>();
  for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1);
  for (const char of t) {
    const count = counts.get(char) ?? 0;
    if (count === 0) return false;
    counts.set(char, count - 1);
  }
  return true;
}
function runTests() { console.log(isAnagram('anagram', 'nagaram')); }
runTests();
