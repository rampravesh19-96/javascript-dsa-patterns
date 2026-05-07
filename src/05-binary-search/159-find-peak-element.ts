/**
 * Problem: Find Peak Element
 * Link: https://leetcode.com/problems/find-peak-element/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * If the slope is rising at mid, a peak must exist on the right; otherwise on the left including mid.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function findPeakElement(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] < nums[mid + 1]) left = mid + 1; else right = mid;
  }
  return left;
}
function runTests(){ console.log(findPeakElement([1,2,3,1])); }
runTests();
