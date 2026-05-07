/**
 * Problem: Longest Consecutive Sequence
 * Link: https://leetcode.com/problems/longest-consecutive-sequence/
 * Difficulty: Medium
 * Pattern: Hash Set
 *
 * Approach:
 * Only start scanning from values that do not have a predecessor.
 * Extend forward to count the full sequence length.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function longestConsecutive(nums: number[]): number {
  const values = new Set(nums);
  let longest = 0;
  for (const num of values) {
    if (values.has(num - 1)) continue;
    let length = 1;
    while (values.has(num + length)) length += 1;
    longest = Math.max(longest, length);
  }
  return longest;
}
function runTests() { console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); }
runTests();
