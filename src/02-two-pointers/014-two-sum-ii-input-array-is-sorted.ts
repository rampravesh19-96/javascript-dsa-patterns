/**
 * Problem: Two Sum II - Input Array Is Sorted
 * Link: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 * Difficulty: Medium
 * Pattern: Two Pointers
 *
 * Approach:
 * Use one pointer at each end of the sorted array.
 * Move pointers based on whether the current sum is too small or too large.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function twoSumSorted(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left += 1; else right -= 1;
  }
  return [];
}
function runTests() { console.log(twoSumSorted([2, 7, 11, 15], 9)); }
runTests();
