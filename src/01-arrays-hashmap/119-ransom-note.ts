/** Problem: Ransom Note
 * Link: https://leetcode.com/problems/ransom-note/
 * Difficulty: Easy
 * Pattern: Hash Map
 * Approach: Count magazine characters and spend them while reading the ransom note.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function canConstruct(ransomNote: string, magazine: string): boolean { const counts = new Map<string, number>(); for (const char of magazine) counts.set(char, (counts.get(char) ?? 0) + 1); for (const char of ransomNote) { const count = counts.get(char) ?? 0; if (count === 0) return false; counts.set(char, count - 1); } return true; }
function runTests(){ console.log(canConstruct('aa','aab')); }
runTests();
