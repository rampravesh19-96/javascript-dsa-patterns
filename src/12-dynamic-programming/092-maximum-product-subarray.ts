/** Problem: Maximum Product Subarray
 * Link: https://leetcode.com/problems/maximum-product-subarray/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: Track both max and min products because a negative value can flip signs.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function maxProduct(nums: number[]): number { let currentMax = nums[0]; let currentMin = nums[0]; let best = nums[0]; for (let i = 1; i < nums.length; i += 1) { const value = nums[i]; const candidates = [value, currentMax * value, currentMin * value]; currentMax = Math.max(...candidates); currentMin = Math.min(...candidates); best = Math.max(best, currentMax); } return best; }
function runTests(){ console.log(maxProduct([2,3,-2,4])); }
runTests();
