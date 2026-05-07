/**
 * Problem: Split Array Largest Sum
 * Link: https://leetcode.com/problems/split-array-largest-sum/
 * Difficulty: Hard
 * Pattern: Binary Search on Answer
 *
 * Approach:
 * Binary search the smallest possible largest subarray sum.
 * Count how many partitions are needed for a chosen limit.
 *
 * Time Complexity: O(n log s)
 * Space Complexity: O(1)
 */
function splitsNeeded(nums: number[], limit: number): number {
  let parts = 1;
  let sum = 0;
  for (const num of nums) {
    if (sum + num > limit) {
      parts += 1;
      sum = 0;
    }
    sum += num;
  }
  return parts;
}
export function splitArray(nums: number[], k: number): number {
  let left = Math.max(...nums);
  let right = nums.reduce((sum, num) => sum + num, 0);
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (splitsNeeded(nums, mid) <= k) right = mid; else left = mid + 1;
  }
  return left;
}
function runTests(){ console.log(splitArray([7,2,5,10,8],2)); }
runTests();
