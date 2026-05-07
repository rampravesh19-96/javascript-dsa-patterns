/**
 * Problem: Capacity To Ship Packages Within D Days
 * Link: https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/
 * Difficulty: Medium
 * Pattern: Binary Search on Answer
 *
 * Approach:
 * Binary search the smallest ship capacity that can finish shipping within the given number of days.
 *
 * Time Complexity: O(n log s)
 * Space Complexity: O(1)
 */
function daysNeeded(weights: number[], capacity: number): number {
  let days = 1;
  let load = 0;
  for (const weight of weights) {
    if (load + weight > capacity) {
      days += 1;
      load = 0;
    }
    load += weight;
  }
  return days;
}
export function shipWithinDays(weights: number[], days: number): number {
  let left = Math.max(...weights);
  let right = weights.reduce((sum, weight) => sum + weight, 0);
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (daysNeeded(weights, mid) <= days) right = mid; else left = mid + 1;
  }
  return left;
}
function runTests(){ console.log(shipWithinDays([1,2,3,4,5,6,7,8,9,10],5)); }
runTests();
