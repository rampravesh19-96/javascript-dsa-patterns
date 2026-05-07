/** Problem: Max Number of K-Sum Pairs
 * Link: https://leetcode.com/problems/max-number-of-k-sum-pairs/
 * Difficulty: Medium
 * Pattern: Two Pointers / Hash Map
 * Approach: Sort the array and greedily pair values whose sum matches k.
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) extra excluding sort
 */
export function maxOperations(nums: number[], k: number): number { nums.sort((a,b)=>a-b); let left = 0, right = nums.length - 1, pairs = 0; while (left < right) { const sum = nums[left] + nums[right]; if (sum === k) { pairs += 1; left += 1; right -= 1; } else if (sum < k) left += 1; else right -= 1; } return pairs; }
function runTests(){ console.log(maxOperations([1,2,3,4],5)); }
runTests();
