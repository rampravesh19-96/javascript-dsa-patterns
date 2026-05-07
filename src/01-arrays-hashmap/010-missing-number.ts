/**
 * Problem: Missing Number
 * Link: https://leetcode.com/problems/missing-number/
 * Difficulty: Easy
 * Pattern: Math / XOR
 *
 * Approach:
 * XOR all indices and values together.
 * Matching numbers cancel, leaving the missing one.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function missingNumber(nums: number[]): number {
  let result = nums.length;
  for (let index = 0; index < nums.length; index += 1) {
    result ^= index ^ nums[index];
  }
  return result;
}
function runTests() { console.log(missingNumber([3, 0, 1])); }
runTests();
