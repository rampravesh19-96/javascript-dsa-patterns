/** Problem: Find the Difference
 * Link: https://leetcode.com/problems/find-the-difference/
 * Difficulty: Easy
 * Pattern: Hash Map / XOR
 * Approach: XOR all characters from both strings so matching characters cancel out.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function findTheDifference(s: string, t: string): string { let code = 0; for (const char of s + t) code ^= char.charCodeAt(0); return String.fromCharCode(code); }
function runTests(){ console.log(findTheDifference('abcd','abcde')); }
runTests();
