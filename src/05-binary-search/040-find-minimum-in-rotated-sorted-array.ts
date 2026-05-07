/**
 * Problem: Find Minimum in Rotated Sorted Array
 * Link: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Compare the midpoint with the right boundary to determine which half contains the minimum.
 * Narrow the range until one index remains.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function findMin(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] > nums[right]) left = mid + 1; else right = mid;
  }
  return nums[left];
}
function runTests() { console.log(findMin([3, 4, 5, 1, 2])); }
runTests();
