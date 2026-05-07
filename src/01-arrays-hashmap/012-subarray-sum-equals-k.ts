/**
 * Problem: Subarray Sum Equals K
 * Link: https://leetcode.com/problems/subarray-sum-equals-k/
 * Difficulty: Medium
 * Pattern: Prefix Sum / Hash Map
 *
 * Approach:
 * Count how many times each prefix sum has appeared.
 * If prefix - k exists, those prefixes form valid subarrays ending here.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function subarraySum(nums: number[], k: number): number {
  const prefixCounts = new Map<number, number>([[0, 1]]);
  let prefix = 0;
  let total = 0;
  for (const num of nums) {
    prefix += num;
    total += prefixCounts.get(prefix - k) ?? 0;
    prefixCounts.set(prefix, (prefixCounts.get(prefix) ?? 0) + 1);
  }
  return total;
}
function runTests() { console.log(subarraySum([1, 1, 1], 2)); }
runTests();
