/**
 * Problem: Maximum Average Subarray I
 * Link: https://leetcode.com/problems/maximum-average-subarray-i/
 * Difficulty: Easy
 * Pattern: Fixed Sliding Window
 *
 * Approach:
 * Compute the first window sum, then slide by adding one value and removing one value.
 * Track the largest sum encountered.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function findMaxAverage(nums: number[], k: number): number {
  let sum = 0;
  for (let index = 0; index < k; index += 1) sum += nums[index];
  let best = sum;
  for (let right = k; right < nums.length; right += 1) {
    sum += nums[right] - nums[right - k];
    best = Math.max(best, sum);
  }
  return best / k;
}
function runTests() { console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4)); }
runTests();
