/**
 * Problem: Sort Colors
 * Link: https://leetcode.com/problems/sort-colors/
 * Difficulty: Medium
 * Pattern: Dutch National Flag
 *
 * Approach:
 * Partition the array into 0s, 1s, and 2s using three pointers.
 * Swap values into the correct region in one linear scan.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function sortColors(nums: number[]): void {
  let low = 0;
  let current = 0;
  let high = nums.length - 1;
  while (current <= high) {
    if (nums[current] === 0) {
      [nums[low], nums[current]] = [nums[current], nums[low]];
      low += 1; current += 1;
    } else if (nums[current] === 2) {
      [nums[current], nums[high]] = [nums[high], nums[current]];
      high -= 1;
    } else {
      current += 1;
    }
  }
}
function runTests() { const nums = [2, 0, 2, 1, 1, 0]; sortColors(nums); console.log(nums); }
runTests();
