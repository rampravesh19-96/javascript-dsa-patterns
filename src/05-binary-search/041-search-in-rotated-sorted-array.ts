/**
 * Problem: Search in Rotated Sorted Array
 * Link: https://leetcode.com/problems/search-in-rotated-sorted-array/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * At each step, one side of the array is normally sorted.
 * Decide whether the target lies in that sorted half, then discard the other half.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function searchRotated(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) right = mid - 1; else left = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[right]) left = mid + 1; else right = mid - 1;
    }
  }
  return -1;
}
function runTests(){ console.log(searchRotated([4,5,6,7,0,1,2],0)); }
runTests();
