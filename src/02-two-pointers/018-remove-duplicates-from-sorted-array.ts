/**
 * Problem: Remove Duplicates from Sorted Array
 * Link: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
 * Difficulty: Easy
 * Pattern: Two Pointers
 *
 * Approach:
 * Track the next unique write position.
 * Copy each new distinct value exactly once.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function removeDuplicates(nums: number[]): number {
  if (nums.length === 0) return 0;
  let write = 1;
  for (let read = 1; read < nums.length; read += 1) {
    if (nums[read] !== nums[read - 1]) {
      nums[write] = nums[read];
      write += 1;
    }
  }
  return write;
}
function runTests() { const nums = [1, 1, 2]; const length = removeDuplicates(nums); console.log(length, nums.slice(0, length)); }
runTests();
