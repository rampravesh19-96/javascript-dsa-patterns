/**
 * Problem: Max Consecutive Ones III
 * Link: https://leetcode.com/problems/max-consecutive-ones-iii/
 * Difficulty: Medium
 * Pattern: Sliding Window
 *
 * Approach:
 * Allow at most k zeroes inside the current window.
 * Shrink from the left when the zero count exceeds k.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function longestOnes(nums: number[], k: number): number {
  let left = 0;
  let zeroes = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right += 1) {
    if (nums[right] === 0) zeroes += 1;
    while (zeroes > k) {
      if (nums[left] === 0) zeroes -= 1;
      left += 1;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
function runTests() { console.log(longestOnes([1,1,1,0,0,0,1,1,1,1,0], 2)); }
runTests();
