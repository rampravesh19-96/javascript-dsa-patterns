/**
 * Problem: Search Insert Position
 * Link: https://leetcode.com/problems/search-insert-position/
 * Difficulty: Easy
 * Pattern: Binary Search
 *
 * Approach:
 * Use binary search to find the first valid target location.
 * If the target is absent, left ends at the insertion index.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function searchInsert(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1; else right = mid - 1;
  }
  return left;
}
function runTests() { console.log(searchInsert([1, 3, 5, 6], 2)); }
runTests();
