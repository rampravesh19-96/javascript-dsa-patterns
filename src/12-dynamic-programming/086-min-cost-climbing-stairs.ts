/** Problem: Min Cost Climbing Stairs
 * Link: https://leetcode.com/problems/min-cost-climbing-stairs/
 * Difficulty: Easy
 * Pattern: DP
 * Approach: Build the cheapest cost to reach each step from the previous one or two steps.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function minCostClimbingStairs(cost: number[]): number { let first = 0; let second = 0; for (let i = 2; i <= cost.length; i += 1) { const current = Math.min(second + cost[i - 1], first + cost[i - 2]); first = second; second = current; } return second; }
function runTests(){ console.log(minCostClimbingStairs([10,15,20])); }
runTests();
