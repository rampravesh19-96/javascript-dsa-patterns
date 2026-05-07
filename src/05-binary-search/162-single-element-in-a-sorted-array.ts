/**
 * Problem: Single Element in a Sorted Array
 * Link: https://leetcode.com/problems/single-element-in-a-sorted-array/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Align mid to an even index and compare it with its pair neighbor.
 * The broken pairing side contains the single element.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function singleNonDuplicate(nums: number[]): number {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    let mid = Math.floor((left + right) / 2);
    if (mid % 2 === 1) mid -= 1;
    if (nums[mid] === nums[mid + 1]) left = mid + 2; else right = mid;
  }
  return nums[left];
}
function runTests(){ console.log(singleNonDuplicate([1,1,2,3,3,4,4,8,8])); }
runTests();
