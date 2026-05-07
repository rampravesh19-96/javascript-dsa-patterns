/** Problem: First Unique Character in a String
 * Link: https://leetcode.com/problems/first-unique-character-in-a-string/
 * Difficulty: Easy
 * Pattern: Hash Map
 * Approach: Count character frequencies, then return the first index with count 1.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function firstUniqChar(s: string): number { const counts = new Map<string, number>(); for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1); for (let i = 0; i < s.length; i += 1) if (counts.get(s[i]) === 1) return i; return -1; }
function runTests(){ console.log(firstUniqChar('leetcode')); }
runTests();
