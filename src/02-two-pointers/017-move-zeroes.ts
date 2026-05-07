/**
 * Problem: Move Zeroes
 * Link: https://leetcode.com/problems/move-zeroes/
 * Difficulty: Easy
 * Pattern: Two Pointers
 *
 * Approach:
 * Keep a write pointer for the next non-zero slot.
 * Swap non-zero values forward in one pass.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function moveZeroes(nums: number[]): void {
  let write = 0;
  for (let read = 0; read < nums.length; read += 1) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read], nums[write]];
      write += 1;
    }
  }
}
function runTests() { const nums = [0, 1, 0, 3, 12]; moveZeroes(nums); console.log(nums); }
runTests();
