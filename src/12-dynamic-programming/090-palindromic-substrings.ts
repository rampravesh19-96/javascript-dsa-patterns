/** Problem: Palindromic Substrings
 * Link: https://leetcode.com/problems/palindromic-substrings/
 * Difficulty: Medium
 * Pattern: Expand Around Center / DP
 * Approach: Count palindromes by expanding around all odd and even centers.
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 */
function countFromCenter(s: string, left: number, right: number): number { let count = 0; while (left >= 0 && right < s.length && s[left] === s[right]) { count += 1; left -= 1; right += 1; } return count; }
export function countSubstrings(s: string): number { let total = 0; for (let i = 0; i < s.length; i += 1) total += countFromCenter(s, i, i) + countFromCenter(s, i, i + 1); return total; }
function runTests(){ console.log(countSubstrings('aaa')); }
runTests();
