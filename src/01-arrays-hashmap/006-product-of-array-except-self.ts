/**
 * Problem: Product of Array Except Self
 * Link: https://leetcode.com/problems/product-of-array-except-self/
 * Difficulty: Medium
 * Pattern: Prefix / Suffix
 *
 * Approach:
 * Store prefix products in the result array, then multiply by suffix products in reverse.
 * This avoids division and keeps the solution linear.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1) extra space excluding output
 */
export function productExceptSelf(nums: number[]): number[] {
  const result = Array(nums.length).fill(1);
  let prefix = 1;
  for (let index = 0; index < nums.length; index += 1) {
    result[index] = prefix;
    prefix *= nums[index];
  }
  let suffix = 1;
  for (let index = nums.length - 1; index >= 0; index -= 1) {
    result[index] *= suffix;
    suffix *= nums[index];
  }
  return result;
}
function runTests() { console.log(productExceptSelf([1, 2, 3, 4])); }
runTests();
