/**
 * Problem: Minimum Size Subarray Sum
 * Link: https://leetcode.com/problems/minimum-size-subarray-sum/
 * Difficulty: Medium
 * Pattern: Sliding Window
 *
 * Approach:
 * Grow the window until the sum reaches target, then shrink it as much as possible.
 * Record the shortest valid length.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function minSubArrayLen(target: number, nums: number[]): number {
  let left = 0;
  let sum = 0;
  let best = Number.POSITIVE_INFINITY;
  for (let right = 0; right < nums.length; right += 1) {
    sum += nums[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= nums[left];
      left += 1;
    }
  }
  return best === Number.POSITIVE_INFINITY ? 0 : best;
}
function runTests() { console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3])); }
runTests();
