/** Problem: Greatest Common Divisor of Strings
 * Link: https://leetcode.com/problems/greatest-common-divisor-of-strings/
 * Difficulty: Easy
 * Pattern: Math / String
 * Approach: A common divisor exists only if concatenations match both ways, then use gcd of lengths.
 * Time Complexity: O(m + n)
 * Space Complexity: O(m + n)
 */
function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b); }
export function gcdOfStrings(str1: string, str2: string): string { if (str1 + str2 !== str2 + str1) return ''; return str1.slice(0, gcd(str1.length, str2.length)); }
function runTests(){ console.log(gcdOfStrings('ABCABC','ABC')); }
runTests();
