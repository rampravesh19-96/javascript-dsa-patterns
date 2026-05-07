/**
 * Problem: Contains Duplicate
 * Link: https://leetcode.com/problems/contains-duplicate/
 * Difficulty: Easy
 * Pattern: Hash Set
 *
 * Approach:
 * Build a set from the array and compare sizes.
 * If the set is smaller, at least one duplicate exists.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function containsDuplicate(nums: number[]): boolean {
  return new Set(nums).size !== nums.length;
}
function runTests() { console.log(containsDuplicate([1, 2, 3, 1])); }
runTests();
