/** Problem: Plus One
 * Link: https://leetcode.com/problems/plus-one/
 * Difficulty: Easy
 * Pattern: Array
 * Approach: Propagate carry from the end until a non-nine digit can be incremented.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function plusOne(digits: number[]): number[] { for (let i = digits.length - 1; i >= 0; i -= 1) { if (digits[i] < 9) { digits[i] += 1; return digits; } digits[i] = 0; } digits.unshift(1); return digits; }
function runTests(){ console.log(plusOne([9,9])); }
runTests();
