/** Problem: Squares of a Sorted Array
 * Link: https://leetcode.com/problems/squares-of-a-sorted-array/
 * Difficulty: Easy
 * Pattern: Two Pointers
 * Approach: The largest square comes from the larger absolute value at either end.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function sortedSquares(nums: number[]): number[] { const result = Array(nums.length); let left = 0, right = nums.length - 1; for (let i = nums.length - 1; i >= 0; i -= 1) if (Math.abs(nums[left]) > Math.abs(nums[right])) result[i] = nums[left] ** 2, left += 1; else result[i] = nums[right] ** 2, right -= 1; return result; }
function runTests(){ console.log(sortedSquares([-4,-1,0,3,10])); }
runTests();
