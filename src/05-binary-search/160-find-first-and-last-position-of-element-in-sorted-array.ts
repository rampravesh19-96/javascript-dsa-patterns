/**
 * Problem: Find First and Last Position of Element in Sorted Array
 * Link: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Run binary search twice: once for the left boundary and once for the right boundary.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
function boundary(nums: number[], target: number, findFirst: boolean): number {
  let left = 0;
  let right = nums.length - 1;
  let answer = -1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) {
      answer = mid;
      if (findFirst) right = mid - 1; else left = mid + 1;
    } else if (nums[mid] < target) left = mid + 1; else right = mid - 1;
  }
  return answer;
}
export function searchRange(nums: number[], target: number): number[] {
  return [boundary(nums, target, true), boundary(nums, target, false)];
}
function runTests(){ console.log(searchRange([5,7,7,8,8,10],8)); }
runTests();
