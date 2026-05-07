/**
 * Problem: First Bad Version
 * Link: https://leetcode.com/problems/first-bad-version/
 * Difficulty: Easy
 * Pattern: Binary Search
 *
 * Approach:
 * Binary search the first version where isBadVersion becomes true.
 * Keep shrinking toward the earliest bad index.
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function firstBadVersion(n: number, isBadVersion: (version: number) => boolean): number {
  let left = 1;
  let right = n;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (isBadVersion(mid)) right = mid; else left = mid + 1;
  }
  return left;
}
function runTests(){ const firstBad = 4; console.log(firstBadVersion(5, version => version >= firstBad)); }
runTests();
