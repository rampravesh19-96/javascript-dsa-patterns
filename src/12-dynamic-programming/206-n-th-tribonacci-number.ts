/** Problem: N-th Tribonacci Number
 * Link: https://leetcode.com/problems/n-th-tribonacci-number/
 * Difficulty: Easy
 * Pattern: DP
 * Approach: Iteratively build each value from the previous three.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function tribonacci(n: number): number { if (n === 0) return 0; if (n < 3) return 1; let a = 0, b = 1, c = 1; for (let i = 3; i <= n; i += 1) [a,b,c] = [b,c,a+b+c]; return c; }
function runTests(){ console.log(tribonacci(4)); }
runTests();
