/** Problem: House Robber II
 * Link: https://leetcode.com/problems/house-robber-ii/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: The circular case becomes the max of robbing excluding the first house or excluding the last house.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function robLine(nums: number[]): number { let a = 0; let b = 0; for (const num of nums) [a, b] = [b, Math.max(b, a + num)]; return b; }
export function robCircular(nums: number[]): number { if (nums.length === 1) return nums[0]; return Math.max(robLine(nums.slice(1)), robLine(nums.slice(0, -1))); }
function runTests(){ console.log(robCircular([2,3,2])); }
runTests();
