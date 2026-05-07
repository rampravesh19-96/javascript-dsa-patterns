/** Problem: Reverse String
 * Link: https://leetcode.com/problems/reverse-string/
 * Difficulty: Easy
 * Pattern: Two Pointers
 * Approach: Swap characters from both ends while moving inward.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function reverseString(s: string[]): void { let left = 0, right = s.length - 1; while (left < right) [s[left++], s[right--]] = [s[right], s[left]]; }
function runTests(){ const arr = ['h','e','l','l','o']; reverseString(arr); console.log(arr); }
runTests();
