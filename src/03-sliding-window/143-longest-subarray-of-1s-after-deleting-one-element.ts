/** Problem: Longest Subarray of 1's After Deleting One Element
 * Link: https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/
 * Difficulty: Medium
 * Pattern: Sliding Window
 * Approach: Keep at most one zero inside the window and subtract one deletion from the window length.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function longestSubarray(nums: number[]): number { let left = 0, zeroes = 0, best = 0; for (let right = 0; right < nums.length; right += 1) { if (nums[right] === 0) zeroes += 1; while (zeroes > 1) { if (nums[left] === 0) zeroes -= 1; left += 1; } best = Math.max(best, right - left); } return best; }
function runTests(){ console.log(longestSubarray([1,1,0,1])); }
runTests();
