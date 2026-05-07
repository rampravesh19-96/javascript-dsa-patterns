/**
 * Problem: Container With Most Water
 * Link: https://leetcode.com/problems/container-with-most-water/
 * Difficulty: Medium
 * Pattern: Two Pointers
 *
 * Approach:
 * Evaluate the area between two ends and move the shorter wall inward.
 * The taller wall cannot help if the shorter wall stays unchanged.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    best = Math.max(best, (right - left) * Math.min(height[left], height[right]));
    if (height[left] < height[right]) left += 1; else right -= 1;
  }
  return best;
}
function runTests() { console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); }
runTests();
