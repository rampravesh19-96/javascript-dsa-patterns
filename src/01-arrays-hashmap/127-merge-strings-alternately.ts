/** Problem: Merge Strings Alternately
 * Link: https://leetcode.com/problems/merge-strings-alternately/
 * Difficulty: Easy
 * Pattern: String
 * Approach: Append one character from each string while either still has remaining characters.
 * Time Complexity: O(m + n)
 * Space Complexity: O(m + n)
 */
export function mergeAlternately(word1: string, word2: string): string { let result = ''; const limit = Math.max(word1.length, word2.length); for (let i = 0; i < limit; i += 1) { if (i < word1.length) result += word1[i]; if (i < word2.length) result += word2[i]; } return result; }
function runTests(){ console.log(mergeAlternately('abc','pqr')); }
runTests();
