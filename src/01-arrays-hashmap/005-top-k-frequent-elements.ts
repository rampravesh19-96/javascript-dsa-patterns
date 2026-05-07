/**
 * Problem: Top K Frequent Elements
 * Link: https://leetcode.com/problems/top-k-frequent-elements/
 * Difficulty: Medium
 * Pattern: Hash Map / Bucket Sort
 *
 * Approach:
 * Count element frequencies, then bucket values by frequency.
 * Read buckets from high to low until k values are collected.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function topKFrequent(nums: number[], k: number): number[] {
  const counts = new Map<number, number>();
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
  for (const num of nums) counts.set(num, (counts.get(num) ?? 0) + 1);
  for (const [num, count] of counts) buckets[count].push(num);
  const result: number[] = [];
  for (let freq = buckets.length - 1; freq >= 0 && result.length < k; freq -= 1) {
    for (const num of buckets[freq]) {
      result.push(num);
      if (result.length === k) break;
    }
  }
  return result;
}
function runTests() { console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); }
runTests();
