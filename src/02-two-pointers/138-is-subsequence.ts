/** Problem: Is Subsequence
 * Link: https://leetcode.com/problems/is-subsequence/
 * Difficulty: Easy
 * Pattern: Two Pointers
 * Approach: Move through t and advance s only on matching characters.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function isSubsequence(s: string, t: string): boolean { let index = 0; for (const char of t) if (char === s[index]) index += 1; return index === s.length; }
function runTests(){ console.log(isSubsequence('abc','ahbgdc')); }
runTests();
