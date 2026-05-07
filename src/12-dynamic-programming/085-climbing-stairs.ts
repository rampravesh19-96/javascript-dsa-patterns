/** Problem: Climbing Stairs
 * Link: https://leetcode.com/problems/climbing-stairs/
 * Difficulty: Easy
 * Pattern: DP
 * Approach: Each step can be reached from the previous one or two steps.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function climbStairs(n: number): number { let one = 1; let two = 1; for (let i = 0; i < n - 1; i += 1) [one, two] = [one + two, one]; return one; }
function runTests(){ console.log(climbStairs(5)); }
runTests();
