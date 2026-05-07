/** Problem: House Robber
 * Link: https://leetcode.com/problems/house-robber/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: At each house choose between skipping it or robbing it plus the best from two houses back.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function rob(nums: number[]): number { let rob1 = 0; let rob2 = 0; for (const num of nums) [rob1, rob2] = [rob2, Math.max(rob2, rob1 + num)]; return rob2; }
function runTests(){ console.log(rob([1,2,3,1])); }
runTests();
