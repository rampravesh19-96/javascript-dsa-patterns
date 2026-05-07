/** Problem: Find Pivot Index
 * Link: https://leetcode.com/problems/find-pivot-index/
 * Difficulty: Easy
 * Pattern: Prefix Sum
 * Approach: Compare left sum with total minus left sum minus current value.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function pivotIndex(nums: number[]): number { const total = nums.reduce((sum, num) => sum + num, 0); let left = 0; for (let i = 0; i < nums.length; i += 1) { if (left === total - left - nums[i]) return i; left += nums[i]; } return -1; }
function runTests(){ console.log(pivotIndex([1,7,3,6,5,6])); }
runTests();
