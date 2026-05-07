/**
 * Problem: Two Sum
 * Link: https://leetcode.com/problems/two-sum/
 * Difficulty: Easy
 * Pattern: Hash Map
 *
 * Approach:
 * Use a map to store previously seen values and their indices.
 * For each value, look up target - current before storing it.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let index = 0; index < nums.length; index += 1) {
    const complement = target - nums[index];
    if (seen.has(complement)) {
      return [seen.get(complement) as number, index];
    }
    seen.set(nums[index], index);
  }
  return [];
}
function runTests() { console.log(twoSum([2, 7, 11, 15], 9)); }
runTests();
