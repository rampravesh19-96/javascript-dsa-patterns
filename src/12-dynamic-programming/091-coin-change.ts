/** Problem: Coin Change
 * Link: https://leetcode.com/problems/coin-change/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: dp[value] stores the minimum number of coins needed for that total.
 * Time Complexity: O(amount * coins)
 * Space Complexity: O(amount)
 */
export function coinChange(coins: number[], amount: number): number { const dp = Array(amount + 1).fill(amount + 1); dp[0] = 0; for (let value = 1; value <= amount; value += 1) for (const coin of coins) if (coin <= value) dp[value] = Math.min(dp[value], 1 + dp[value - coin]); return dp[amount] > amount ? -1 : dp[amount]; }
function runTests(){ console.log(coinChange([1,2,5],11)); }
runTests();
