/** Problem: Unique Paths
 * Link: https://leetcode.com/problems/unique-paths/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: Each cell can be reached from the top or the left.
 * Time Complexity: O(m * n)
 * Space Complexity: O(n)
 */
export function uniquePaths(m: number, n: number): number { const dp = Array(n).fill(1); for (let row = 1; row < m; row += 1) for (let col = 1; col < n; col += 1) dp[col] += dp[col - 1]; return dp[n - 1]; }
function runTests(){ console.log(uniquePaths(3,7)); }
runTests();
