/**
 * Problem: Peak Index in a Mountain Array
 * Link: https://leetcode.com/problems/peak-index-in-a-mountain-array/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Compare mid with the next value to determine whether the peak lies to the right or left.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function peakIndexInMountainArray(arr: number[]): number {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] < arr[mid + 1]) left = mid + 1; else right = mid;
  }
  return left;
}
function runTests(){ console.log(peakIndexInMountainArray([0,2,1,0])); }
runTests();
