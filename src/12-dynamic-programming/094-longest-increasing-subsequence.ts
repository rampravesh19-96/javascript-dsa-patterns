/** Problem: Longest Increasing Subsequence
 * Link: https://leetcode.com/problems/longest-increasing-subsequence/
 * Difficulty: Medium
 * Pattern: DP / Binary Search
 * Approach: Maintain the smallest possible tail for each subsequence length.
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function lengthOfLIS(nums: number[]): number { const tails: number[] = []; for (const num of nums) { let left = 0; let right = tails.length; while (left < right) { const mid = Math.floor((left + right) / 2); if (tails[mid] < num) left = mid + 1; else right = mid; } tails[left] = num; } return tails.length; }
function runTests(){ console.log(lengthOfLIS([10,9,2,5,3,7,101,18])); }
runTests();
