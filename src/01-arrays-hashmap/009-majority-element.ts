/**
 * Problem: Majority Element
 * Link: https://leetcode.com/problems/majority-element/
 * Difficulty: Easy
 * Pattern: Boyer-Moore Voting
 *
 * Approach:
 * Cancel out different values using a running candidate and counter.
 * The majority element remains at the end.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function majorityElement(nums: number[]): number {
  let candidate = 0;
  let count = 0;
  for (const num of nums) {
    if (count === 0) candidate = num;
    count += num === candidate ? 1 : -1;
  }
  return candidate;
}
function runTests() { console.log(majorityElement([2, 2, 1, 1, 1, 2, 2])); }
runTests();
