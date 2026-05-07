/**
 * Problem: Search in Rotated Sorted Array II
 * Link: https://leetcode.com/problems/search-in-rotated-sorted-array-ii/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Use the rotated-array binary search logic, but trim duplicate edges when ordering is ambiguous.
 *
 * Time Complexity: O(log n) average, O(n) worst case
 * Space Complexity: O(1)
 */
export function searchRotatedWithDuplicates(nums: number[], target: number): boolean {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return true;
    if (nums[left] === nums[mid] && nums[mid] === nums[right]) {
      left += 1;
      right -= 1;
    } else if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) right = mid - 1; else left = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[right]) left = mid + 1; else right = mid - 1;
    }
  }
  return false;
}
function runTests(){ console.log(searchRotatedWithDuplicates([2,5,6,0,0,1,2],0)); }
runTests();
