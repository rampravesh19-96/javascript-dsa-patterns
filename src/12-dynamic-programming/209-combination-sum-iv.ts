/** Problem: Combination Sum IV
 * Link: https://leetcode.com/problems/combination-sum-iv/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: dp[total] sums the ways to reach total by ending with each candidate.
 * Time Complexity: O(target * nums.length)
 * Space Complexity: O(target)
 */
export function combinationSum4(nums: number[], target: number): number { const dp = Array(target + 1).fill(0); dp[0] = 1; for (let total = 1; total <= target; total += 1) for (const num of nums) if (num <= total) dp[total] += dp[total - num]; return dp[target]; }
function runTests(){ console.log(combinationSum4([1,2,3],4)); }
runTests();
