/**
 * Problem: 3Sum
 * Link: https://leetcode.com/problems/3sum/
 * Difficulty: Medium
 * Pattern: Two Pointers
 *
 * Approach:
 * Sort the array, fix one value, then find the remaining pair with two pointers.
 * Skip duplicates so each triplet appears once.
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(1) extra space excluding sorting
 */
export function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const result: number[][] = [];
  for (let index = 0; index < nums.length - 2; index += 1) {
    if (index > 0 && nums[index] === nums[index - 1]) continue;
    let left = index + 1;
    let right = nums.length - 1;
    while (left < right) {
      const sum = nums[index] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[index], nums[left], nums[right]]);
        left += 1; right -= 1;
        while (left < right && nums[left] === nums[left - 1]) left += 1;
        while (left < right && nums[right] === nums[right + 1]) right -= 1;
      } else if (sum < 0) {
        left += 1;
      } else {
        right -= 1;
      }
    }
  }
  return result;
}
function runTests() { console.log(threeSum([-1, 0, 1, 2, -1, -4])); }
runTests();
