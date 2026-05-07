/**
 * Problem: Find All Numbers Disappeared in an Array
 * Link: https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/
 * Difficulty: Easy
 * Pattern: Index Marking
 *
 * Approach:
 * Mark the index corresponding to each value as negative.
 * Positive positions at the end reveal missing values.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1) extra space excluding output
 */
export function findDisappearedNumbers(nums: number[]): number[] {
  for (const num of nums) {
    const index = Math.abs(num) - 1;
    nums[index] = -Math.abs(nums[index]);
  }
  const result: number[] = [];
  for (let index = 0; index < nums.length; index += 1) {
    if (nums[index] > 0) result.push(index + 1);
  }
  return result;
}
function runTests() { console.log(findDisappearedNumbers([4, 3, 2, 7, 8, 2, 3, 1])); }
runTests();
